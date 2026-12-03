import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdSchema,
  UUIDv4Schema,
  ShortUUIDSchema,
  CurrentPasswordSchema,
  VideoLanguageSetSchema,
  VideoPlaylistPrivacySetSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoCommentsPolicySetSchema,
  VideoRecommendationScopeSetSchema,
  VideoAIUsageSetSchema,
  VideoCommercialContentSetSchema,
  BlockStatusSchema,
  NSFWFlagSchema,
  UserRoleSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoReplaySettingsSchema,
  UserExportStateSchema,
  UserImportStateSchema,
  AbuseStateSetSchema,
  VideoScheduledUpdateSchema,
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
  ChangeOwnershipStateSchema,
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
  NotificationTypeSchema,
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
  RunnerJobStateSchema,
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
        },
        '404': { description: 'account not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(FollowSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Literal('createdAt')),
          search: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AccountSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ServerConfigSchema)),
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
              schema: resolver(toStandardSchemaV1(ServerConfigAboutSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config/about' },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-peertube-language': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerConfigCustomSchema)) },
          },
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          bannerfile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          avatarfile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          logoType: Type.Union([
            Type.Literal('favicon'),
            Type.Literal('header-wide'),
            Type.Literal('header-square'),
            Type.Literal('opengraph'),
          ]),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          logofile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          logoType: Type.Union([
            Type.Literal('favicon'),
            Type.Literal('header-wide'),
            Type.Literal('header-square'),
            Type.Literal('opengraph'),
          ]),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomHomepageSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          content: Type.Optional(
            Type.String({
              description: 'content of the homepage, that will be injected in the client',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          processRoles: Type.Optional(
            Type.Array(Type.Union([Type.Literal('primary'), Type.Literal('secondary')]), {
              minItems: 1,
              description:
                'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          processRoles: Type.Optional(
            Type.Array(Type.Union([Type.Literal('primary'), Type.Literal('secondary')]), {
              minItems: 1,
              description:
                'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(JobSchema, { maxItems: 100 })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Union([
            Type.Literal(''),
            Type.Literal('active'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('waiting'),
            Type.Literal('delayed'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          jobType: Type.Optional(JobTypeSchema),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ jobType: JobTypeSchema, jobId: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(FollowSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
          actorType: Type.Optional(
            Type.Union([
              Type.Literal('Person'),
              Type.Literal('Application'),
              Type.Literal('Group'),
              Type.Literal('Service'),
              Type.Literal('Organization'),
            ]),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ handle: Type.String({ format: 'email' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ handle: Type.String({ format: 'email' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ handle: Type.String({ format: 'email' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(FollowSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(Type.Union([Type.Literal('pending'), Type.Literal('accepted')])),
          actorType: Type.Optional(
            Type.Union([
              Type.Literal('Person'),
              Type.Literal('Application'),
              Type.Literal('Group'),
              Type.Literal('Service'),
              Type.Literal('Organization'),
            ]),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          hosts: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          handles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ hostOrHandle: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          blocked: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          role: Type.Optional(UserRoleSchema),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([
              Type.Literal('-id'),
              Type.Literal('-username'),
              Type.Literal('-createdAt'),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddUserResponseSchema)) },
          },
          links: {
            GetUser: { operationId: 'getUser', parameters: { id: '$response.body#/user/id' } },
            PutUser: { operationId: 'putUser', parameters: { id: '$response.body#/user/id' } },
            DelUser: { operationId: 'delUser', parameters: { id: '$response.body#/user/id' } },
          },
        },
        '403': { description: 'insufficient authority to create an admin or moderator' },
      },
    }),
    validator('json', toStandardSchemaV1(AddUserSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([UserSchema, UserWithStatsSchema]))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          withStats: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateUserSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.Optional(
            Type.String({
              minLength: 0,
              maxLength: 500,
              description: 'Optional reason for blocking the user',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchema)) },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    token_type: Type.Optional(Type.String({ examples: ['Bearer'] })),
                    access_token: Type.Optional(
                      Type.String({
                        description: 'valid for 1 day',
                        examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
                      }),
                    ),
                    refresh_token: Type.Optional(
                      Type.String({
                        description: 'valid for 2 weeks',
                        examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
                      }),
                    ),
                    expires_in: Type.Optional(Type.Integer({ minimum: 0, examples: [14399] })),
                    refresh_token_expires_in: Type.Optional(
                      Type.Integer({ minimum: 0, examples: [1209600] }),
                    ),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-peertube-otp': Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            OAuthTokenPasswordSchema,
            Type.Object({ grant_type: Type.Literal('password') }),
          ]),
          Type.Intersect([
            OAuthTokenRefreshTokenSchema,
            Type.Object({ grant_type: Type.Literal('refresh_token') }),
          ]),
        ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(TokenSessionSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tokenSessionId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ email: Type.String({ description: 'User email' }) })),
    ),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.String({ description: 'Registration email' }) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          verificationString: Type.String(),
          isPendingEmail: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          registrationId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ verificationString: Type.String() }))),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ email: Type.String({ description: 'User email' }) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ verificationString: Type.String(), password: Type.String() }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RequestTwoFactorResponseSchema))),
            },
          },
        },
        '403': { description: 'invalid password' },
        '404': { description: 'user not found' },
        '429': { description: 'too many password checks for this user' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currentPassword: Type.Optional(
            Type.String({ description: 'Password of the currently authenticated user' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          requestToken: Type.String({ description: 'Token to identify the two factor request' }),
          otpToken: Type.String({ description: 'OTP token generated by the app' }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currentPassword: Type.Optional(
            Type.String({
              description:
                'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-range': Type.String({ examples: ['bytes 0-262143/2469036'] }),
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-upload-content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'x-upload-content-type': Type.String({ examples: ['video/mp4'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserImportResumableSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    state: Type.Optional(
                      Type.Object({
                        id: Type.Optional(UserImportStateSchema),
                        label: Type.Optional(Type.String()),
                      }),
                    ),
                    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    export: Type.Optional(Type.Object({ id: Type.Optional(Type.Integer()) })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          withVideoFiles: Type.Optional(
            Type.Boolean({ description: 'Whether to include video files in the archive' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    state: Type.Optional(
                      Type.Object({
                        id: Type.Optional(UserExportStateSchema),
                        label: Type.Optional(Type.String()),
                      }),
                    ),
                    size: Type.Optional(
                      Type.Integer({ description: 'Size of the archive file in bytes' }),
                    ),
                    privateDownloadUrl: Type.Optional(
                      Type.String({
                        description:
                          'This URL already contains the JWT token, so no additional authentication credentials are required',
                      }),
                    ),
                    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
                    expiresOn: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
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
    validator('json', toStandardSchemaV1(UpdateMeSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoCommentForOwnerOrAdminSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          searchAccount: Type.Optional(Type.String()),
          searchVideo: Type.Optional(Type.String()),
          videoId: Type.Optional(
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
          videoChannelId: Type.Optional(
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
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isHeldForReview: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoImportsListSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          videoId: Type.Optional(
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
          targetUrl: Type.Optional(Type.String()),
          videoChannelSyncId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          stateOneOf: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    videoQuotaUsed: Type.Optional(
                      Type.Number({
                        description: 'The user video quota used so far in bytes',
                        examples: [16810141515],
                      }),
                    ),
                    videoQuotaUsedDaily: Type.Optional(
                      Type.Number({
                        description: 'The user video quota used today in bytes',
                        examples: [1681014151],
                      }),
                    ),
                  }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetMeVideoRatingSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          channelNameOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([
              Type.Literal('-id'),
              Type.Literal('-createdAt'),
              Type.Literal('-channelUpdatedAt'),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          uri: Type.String({
            format: 'uri',
            description: 'uri of the video channels to subscribe to',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ uris: Type.Array(Type.String({ format: 'uri' })) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationListResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          typeOneOf: Type.Optional(Type.Array(NotificationTypeSchema)),
          unread: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.Integer(), {
            description: 'ids of the notifications to mark as read',
          }),
        }),
      ),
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
    validator('json', toStandardSchemaV1(UserNotificationSettingsSchema)),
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
    validator('json', toStandardSchemaV1(Type.Object({ feature: NewFeatureInfoTypeSchema }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          search: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          beforeDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'history before this date will be deleted',
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ avatars: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          avatarfile: Type.Optional(Type.String({ description: 'The file to upload' })),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    state: Type.Optional(
                      Type.Object({
                        id: Type.Optional(UserRegistrationStateSchema),
                        label: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Intersect([
          RegisterUserSchema,
          Type.Object({
            registrationReason: Type.Optional(
              Type.String({
                description:
                  'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
              }),
            ),
          }),
        ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    state: Type.Optional(
                      Type.Object({
                        id: Type.Optional(UserRegistrationStateSchema),
                        label: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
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
    validator('json', toStandardSchemaV1(UserRegistrationRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          registrationId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRegistrationAcceptOrRejectSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          registrationId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRegistrationAcceptOrRejectSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          registrationId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(UserRegistrationSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('-createdAt'),
              Type.Literal('createdAt'),
              Type.Literal('state'),
              Type.Literal('-state'),
            ]),
          ),
          stateOneOf: Type.Optional(Type.Array(UserRegistrationStateSchema)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ChangeOwnershipSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('-createdAt'), Type.Literal('createdAt')])),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.Integer({
            description: 'Target channel id owned by the authenticated user',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ChangeOwnershipSchema)),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(ChangeOwnershipStateSchema),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('-createdAt'), Type.Literal('createdAt')])),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ChangeOwnershipSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('-createdAt'), Type.Literal('createdAt')])),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ChangeOwnershipSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'invalid parameters' },
        '403': { description: 'cannot manage the channel' },
        '404': { description: 'channel not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(ChangeOwnershipStateSchema),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('-createdAt'), Type.Literal('createdAt')])),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoTokenResponseSchema)) },
          },
        },
        '400': { description: 'incorrect parameters' },
        '404': { description: 'video not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          tasks: Type.Array(
            Type.Union([
              Type.Object({
                name: Type.Optional(Type.Literal('cut')),
                options: Type.Optional(
                  Type.Object({
                    start: Type.Optional(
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
                    end: Type.Optional(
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
                  }),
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
              Type.Object({
                name: Type.Optional(Type.Literal('remove-segments')),
                options: Type.Optional(
                  Type.Object({
                    segments: Type.Array(
                      Type.Object({
                        start: Codec(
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
                        end: Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 1,
                            () => 'must be >= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      }),
                      { minItems: 1 },
                    ),
                  }),
                ),
              }),
            ]),
          ),
          saveAsNewVideo: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              minLength: 3,
              maxLength: 120,
              description:
                'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          scope: Type.Optional(VideoRecommendationScopeSetSchema),
          videoId: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              UUIDv4Schema,
              ShortUUIDSchema,
            ]),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          excludeVideoIds: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { maxItems: 50 },
            ),
          ),
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/videos/languages' },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ scope: Type.Optional(Type.Literal('subtitle')) })),
    ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoDetailsSchema)) },
          },
        },
        '401': {
          description: 'Requires authentication or the video requires a password',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerErrorSchema)) },
          },
        },
        '403': {
          description: 'Invalid authentication or the video requires a password',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.Optional(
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
          thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
          previewfile: Type.Optional(
            Type.String({
              description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
              deprecated: true,
            }),
          ),
          category: Type.Optional(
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
          licence: Type.Optional(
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
          language: Type.Optional(VideoLanguageSetSchema),
          privacy: Type.Optional(VideoPrivacySetSchema),
          description: Type.Optional(Type.String({ description: 'Video description' })),
          waitTranscoding: Type.Optional(
            Type.String({
              description: 'Whether or not we wait transcoding before publish the video',
            }),
          ),
          support: Type.Optional(
            Type.Union([
              Type.String({
                minLength: 3,
                maxLength: 1000,
                description: 'A text tell the audience how to support the video creator',
                examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
              }),
              Type.Null(),
            ]),
          ),
          nsfw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nsfwSummary: Type.Optional(
            Type.Any({ description: 'More information about the sensitive content of the video' }),
          ),
          nsfwFlags: Type.Optional(NSFWFlagSchema),
          name: Type.Optional(
            Type.String({ minLength: 3, maxLength: 120, description: 'Video name' }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
              minItems: 1,
              maxItems: 5,
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
            }),
          ),
          commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
          recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
          aiUsage: Type.Optional(VideoAIUsageSetSchema),
          commercialContent: Type.Optional(VideoCommercialContentSetSchema),
          downloadEnabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          originallyPublishedAt: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Date when the content was originally published',
              }),
              Type.Null(),
            ]),
          ),
          scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
          videoPasswords: Type.Optional(AddVideoPasswordsSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserViewingVideoSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsOverallSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String({ format: 'date-time' })),
          endDate: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsUserAgentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String({ format: 'date-time' })),
          endDate: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsRetentionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsTimeserieSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          metric: Type.Union([Type.Literal('viewers'), Type.Literal('aggregateWatchTime')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String({ format: 'date-time' })),
          endDate: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            name: Type.String({
              minLength: 3,
              maxLength: 120,
              description: 'Video name',
              examples: ['What is PeerTube?'],
            }),
            channelId: Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            privacy: Type.Optional(VideoPrivacySetSchema),
            category: Type.Optional(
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
            licence: Type.Optional(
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
            language: Type.Optional(VideoLanguageSetSchema),
            description: Type.Optional(
              Type.String({
                description: 'Video description',
                examples: [
                  '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                ],
              }),
            ),
            waitTranscoding: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            generateTranscription: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            support: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 3,
                  maxLength: 1000,
                  description: 'A text tell the audience how to support the video creator',
                  examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
                }),
                Type.Null(),
              ]),
            ),
            nsfw: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            nsfwSummary: Type.Optional(
              Type.Any({
                description: 'More information about the sensitive content of the video',
              }),
            ),
            nsfwFlags: Type.Optional(NSFWFlagSchema),
            tags: Type.Optional(
              Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
                minItems: 1,
                maxItems: 5,
                uniqueItems: true,
                description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
                examples: [['framasoft', 'peertube']],
              }),
            ),
            commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
            recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
            aiUsage: Type.Optional(VideoAIUsageSetSchema),
            commercialContent: Type.Optional(VideoCommercialContentSetSchema),
            downloadEnabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            originallyPublishedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Date when the content was originally published',
              }),
            ),
            scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
            thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
            previewfile: Type.Optional(
              Type.String({
                description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
                deprecated: true,
              }),
            ),
            videoPasswords: Type.Optional(AddVideoPasswordsSchema),
          }),
          Type.Object({ videofile: Type.String({ description: 'Video file' }) }),
        ]),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-range': Type.String({ examples: ['bytes 0-262143/2469036'] }),
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-upload-content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'x-upload-content-type': Type.String({ examples: ['video/mp4'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoUploadRequestResumableSchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
        },
        '400': { description: '`magnetUri` or `targetUrl` or a torrent file missing' },
        '403': { description: "video didn't pass pre-import filter" },
        '409': { description: 'HTTP or Torrent/magnetURI import not enabled' },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Union([
            Type.Object({ targetUrl: Type.Unknown() }),
            Type.Object({ magnetUri: Type.Unknown() }),
            Type.Object({ torrentfile: Type.Unknown() }),
          ]),
          Type.Object({
            name: Type.String({
              minLength: 3,
              maxLength: 120,
              description: 'Video name',
              examples: ['What is PeerTube?'],
            }),
            channelId: Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            privacy: Type.Optional(VideoPrivacySetSchema),
            category: Type.Optional(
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
            licence: Type.Optional(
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
            language: Type.Optional(VideoLanguageSetSchema),
            description: Type.Optional(
              Type.String({
                description: 'Video description',
                examples: [
                  '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                ],
              }),
            ),
            waitTranscoding: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            generateTranscription: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            support: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 3,
                  maxLength: 1000,
                  description: 'A text tell the audience how to support the video creator',
                  examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
                }),
                Type.Null(),
              ]),
            ),
            nsfw: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            nsfwSummary: Type.Optional(
              Type.Any({
                description: 'More information about the sensitive content of the video',
              }),
            ),
            nsfwFlags: Type.Optional(NSFWFlagSchema),
            tags: Type.Optional(
              Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
                minItems: 1,
                maxItems: 5,
                uniqueItems: true,
                description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
                examples: [['framasoft', 'peertube']],
              }),
            ),
            commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
            recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
            aiUsage: Type.Optional(VideoAIUsageSetSchema),
            commercialContent: Type.Optional(VideoCommercialContentSetSchema),
            downloadEnabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            originallyPublishedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Date when the content was originally published',
              }),
            ),
            scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
            thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
            previewfile: Type.Optional(
              Type.String({
                description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
                deprecated: true,
              }),
            ),
            videoPasswords: Type.Optional(AddVideoPasswordsSchema),
          }),
        ]),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          channelId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          saveReplay: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          replaySettings: Type.Optional(LiveVideoReplaySettingsSchema),
          permanentLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
          dvrWindow: Type.Optional(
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
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Live video/replay thumbnail file' }),
          ),
          previewfile: Type.Optional(
            Type.String({
              description: 'Deprecated in PeerTube v8.1, use thumbnailfile instead',
              deprecated: true,
            }),
          ),
          privacy: Type.Optional(VideoPrivacySetSchema),
          category: Type.Optional(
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
          licence: Type.Optional(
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
          language: Type.Optional(VideoLanguageSetSchema),
          description: Type.Optional(Type.String({ description: 'Live video/replay description' })),
          support: Type.Optional(
            Type.Union([
              Type.String({
                minLength: 3,
                maxLength: 1000,
                description: 'A text tell the audience how to support the creator',
                examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
              }),
              Type.Null(),
            ]),
          ),
          nsfw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          nsfwSummary: Type.Optional(
            Type.Any({ description: 'More information about the sensitive content of the video' }),
          ),
          nsfwFlags: Type.Optional(NSFWFlagSchema),
          name: Type.String({
            minLength: 3,
            maxLength: 120,
            description: 'Live video/replay name',
          }),
          tags: Type.Optional(
            Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
              minItems: 1,
              maxItems: 5,
              description:
                'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
            }),
          ),
          commentsPolicy: Type.Optional(VideoCommentsPolicySetSchema),
          recommendationScope: Type.Optional(VideoRecommendationScopeSetSchema),
          aiUsage: Type.Optional(VideoAIUsageSetSchema),
          commercialContent: Type.Optional(VideoCommercialContentSetSchema),
          downloadEnabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          schedules: Type.Optional(Type.Array(LiveScheduleSchema, { maxItems: 10 })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveVideoResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LiveVideoUpdateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(LiveVideoSessionResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sort: Type.Optional(Type.String({ examples: ['-createdAt'] })) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveVideoSessionResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoSourceSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-range': Type.String({ examples: ['bytes 0-262143/2469036'] }),
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-upload-content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          'x-upload-content-type': Type.String({ examples: ['video/mp4'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoReplaceSourceRequestResumableSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ upload_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AbuseSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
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
          state: Type.Optional(AbuseStateSetSchema),
          sort: Type.Optional(
            Type.Union([Type.Literal('-id'), Type.Literal('-createdAt'), Type.Literal('-state')]),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AbuseSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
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
          predefinedReason: Type.Optional(PredefinedAbuseReasonsSchema),
          search: Type.Optional(Type.String()),
          state: Type.Optional(AbuseStateSetSchema),
          searchReporter: Type.Optional(Type.String()),
          searchReportee: Type.Optional(Type.String()),
          searchVideo: Type.Optional(Type.String()),
          searchVideoChannel: Type.Optional(Type.String()),
          videoIs: Type.Optional(
            Type.Union([Type.Literal('deleted'), Type.Literal('blacklisted')]),
          ),
          filter: Type.Optional(
            Type.Union([Type.Literal('video'), Type.Literal('comment'), Type.Literal('account')]),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([Type.Literal('-id'), Type.Literal('-createdAt'), Type.Literal('-state')]),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    abuse: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'incorrect request parameters' },
        '403': { description: 'cannot report a video you own or that you collaborate on' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.String({
            minLength: 2,
            maxLength: 3000,
            description: 'Reason why the user reports this video',
          }),
          predefinedReasons: Type.Optional(PredefinedAbuseReasonsSchema),
          video: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Unknown()),
              startAt: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Timestamp in the video that marks the beginning of the report',
                }),
              ),
              endAt: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Timestamp in the video that marks the ending of the report',
                }),
              ),
            }),
          ),
          comment: Type.Optional(
            Type.Object({
              id: Type.Optional(IdSchema),
              videoUUID: Type.Optional(
                Type.String({
                  format: 'uuid',
                  description:
                    'UUID of the video of the comment, required to report a comment of an unlisted video',
                }),
              ),
            }),
          ),
          account: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer({ description: 'Account id to report' })),
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          abuseId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(AbuseStateSetSchema),
          moderationComment: Type.Optional(
            Type.String({
              minLength: 2,
              maxLength: 3000,
              description: 'Update the report comment visible only to the moderation team',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          abuseId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AbuseMessageSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          abuseId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          abuseId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.String({ minLength: 2, maxLength: 3000, description: 'Message to send' }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          abuseId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          abuseMessageId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoBlacklistUpdateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoBlacklistCreateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoBlacklistSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
          search: Type.Optional(Type.String()),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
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
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ storyboards: Type.Optional(Type.Array(StoryboardSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoCaptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ forceTranscription: Type.Optional(Type.Boolean({ default: false })) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          captionfile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChaptersSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chapters: Type.Optional(
            Type.Array(
              Type.Object({
                title: Type.Optional(Type.String()),
                timecode: Type.Optional(Type.Integer()),
              }),
              { maxItems: 500 },
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    policy: Type.Optional(
                      Type.Object({
                        id: Type.Optional(VideoEmbedPrivacySchema),
                        label: Type.Optional(Type.String({ examples: ['Allowlist'] })),
                      }),
                    ),
                    domains: Type.Optional(Type.Array(Type.String({ examples: ['example.com'] }))),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'invalid request' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          policy: Type.Optional(VideoEmbedPrivacySchema),
          domains: Type.Optional(
            Type.Array(Type.String({ examples: ['example.com'] }), { maxItems: 500 }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    domainAllowed: Type.Optional(Type.Boolean()),
                    userBypassAllowed: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'invalid request' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoPasswordListSchema)) },
          },
        },
        '400': { description: 'video is not password protected' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ passwords: Type.Optional(AddVideoPasswordsSchema) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ password: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          passwordId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    videoChannel: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VideoChannelCreateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoChannelUpdateSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelActivityListResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          playlistType: Type.Optional(VideoPlaylistTypeSetSchema),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          startPosition: Type.Integer({
            minimum: 1,
            description: 'Start position of the element to reorder',
          }),
          insertAfterPosition: Type.Integer({
            minimum: 0,
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
          reorderLength: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'How many element from `startPosition` to reorder',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(FollowSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Literal('createdAt')),
          search: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ avatars: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          avatarfile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ banners: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          bannerfile: Type.Optional(Type.String({ description: 'The file to upload.' })),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ImportVideosInChannelCreateSchema)),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ videoChannelSync: Type.Optional(VideoChannelSyncSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(VideoChannelSyncCreateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          channelSyncId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          channelSyncId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlayerVideoSettingsSchema)) },
          },
        },
        '404': { description: 'video not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlayerVideoSettingsSchema)) },
          },
        },
        '404': { description: 'video not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlayerVideoSettingsUpdateSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlayerChannelSettingsSchema)),
            },
          },
        },
        '404': { description: 'video channel not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlayerChannelSettingsSchema)),
            },
          },
        },
        '404': { description: 'video channel not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlayerChannelSettingsUpdateSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          playlistType: Type.Optional(VideoPlaylistTypeSetSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    videoPlaylist: Type.Optional(
                      Type.Object({
                        id: Type.Optional(IdSchema),
                        uuid: Type.Optional(UUIDv4Schema),
                        shortUUID: Type.Optional(Type.Unknown()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String({
            minLength: 1,
            maxLength: 120,
            description: 'Video playlist display name',
          }),
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Video playlist thumbnail file' }),
          ),
          privacy: Type.Optional(VideoPlaylistPrivacySetSchema),
          description: Type.Optional(
            Type.String({
              minLength: 3,
              maxLength: 1000,
              description: 'Video playlist description',
            }),
          ),
          videoChannelId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoPlaylistSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 120,
              description: 'Video playlist display name',
            }),
          ),
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Video playlist thumbnail file' }),
          ),
          privacy: Type.Optional(VideoPlaylistPrivacySetSchema),
          description: Type.Optional(Type.String({ description: 'Video playlist description' })),
          videoChannelId: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(IdSchema),
                          position: Type.Optional(Type.Integer({ examples: [2] })),
                          startTimestamp: Type.Optional(
                            Type.Union([Type.Integer({ examples: [10] }), Type.Null()]),
                          ),
                          stopTimestamp: Type.Optional(
                            Type.Union([Type.Integer({ examples: [41] }), Type.Null()]),
                          ),
                          video: Type.Optional(VideoSchema),
                        }),
                        { maxItems: 100 },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    videoPlaylistElement: Type.Optional(
                      Type.Object({ id: Type.Optional(Type.Integer({ examples: [2] })) }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          videoId: Type.Union([Type.Unknown(), Type.Unknown()], {
            description: 'Video to add in the playlist',
          }),
          startTimestamp: Type.Optional(
            Type.Integer({ description: 'Start the video at this specific timestamp' }),
          ),
          stopTimestamp: Type.Optional(
            Type.Integer({ description: 'Stop the video at this specific timestamp' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          startPosition: Type.Integer({
            minimum: 1,
            description: 'Start position of the element to reorder',
          }),
          insertAfterPosition: Type.Integer({
            minimum: 0,
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
          reorderLength: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'How many element from `startPosition` to reorder',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          playlistElementId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          startTimestamp: Type.Optional(
            Type.Integer({ description: 'Start the video at this specific timestamp' }),
          ),
          stopTimestamp: Type.Optional(
            Type.Integer({ description: 'Stop the video at this specific timestamp' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          playlistId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          playlistElementId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    videoId: Type.Optional(
                      Type.Array(
                        Type.Object({
                          playlistElementId: Type.Optional(Type.Integer()),
                          playlistId: Type.Optional(Type.Integer()),
                          startTimestamp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          stopTimestamp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          videoIds: Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
          playlistType: Type.Optional(VideoPlaylistTypeSetSchema),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          channelNameOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          withStats: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          statsDays: Type.Optional(
            Type.Union([Type.Literal(30), Type.Literal(90), Type.Literal(365), Type.Literal(0)], {
              default: 30,
            }),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoChannelSyncListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          includeCollaborations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoRatingSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          rating: Type.Optional(Type.Union([Type.Literal('like'), Type.Literal('dislike')])),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([Type.Literal('-createdAt'), Type.Literal('-totalReplies')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadPostResponseSchema)),
            },
          },
        },
        '404': { description: 'video does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ text: Type.Unknown() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoCommentThreadTreeSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          threadId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxDepth: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repliesPerLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'Total number of direct replies of the comment',
                        examples: [13],
                      }),
                    ),
                    data: Type.Optional(Type.Array(VideoCommentThreadTreeSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          commentId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('-createdAt')], {
              default: 'createdAt',
            }),
          ),
          maxDepth: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repliesPerLevel: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoCommentForOwnerOrAdminSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          searchAccount: Type.Optional(Type.String()),
          searchVideo: Type.Optional(Type.String()),
          videoId: Type.Optional(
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
          videoChannelId: Type.Optional(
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
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onLocalVideo: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeMuted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadPostResponseSchema)),
            },
          },
        },
        '404': { description: 'thread or video does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          commentId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ text: Type.Unknown() }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          commentId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          commentId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-peertube-video-password': Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ rating: Type.Union([Type.Literal('like'), Type.Literal('dislike')]) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          transcodingType: Type.Union([Type.Literal('hls'), Type.Literal('web-video')]),
          forceTranscoding: Type.Optional(
            Type.Boolean({
              description: 'If the video is stuck in transcoding state, do it anyway',
              default: false,
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
        },
        '500': { description: 'search index unavailable' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
          uuids: Type.Optional(Type.Any()),
          searchTarget: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('search-index')]),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
                Type.Literal('-comments'),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          nsfwFlagsIncluded: Type.Optional(NSFWFlagSchema),
          nsfwFlagsExcluded: Type.Optional(NSFWFlagSchema),
          aiUsageOneOf: Type.Optional(
            Type.Union([VideoAIUsageSetSchema, Type.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeScheduledLive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          categoryOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          licenceOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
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
            ]),
          ),
          languageOneOf: Type.Optional(
            Type.Union([VideoLanguageSetSchema, Type.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
              Type.Literal(16),
              Type.Literal(32),
            ]),
          ),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebVideoFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          host: Type.Optional(Type.String()),
          autoTagOneOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          stateOneOf: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          excludeAlreadyWatched: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          startDate: Type.Optional(Type.String({ format: 'date-time' })),
          endDate: Type.Optional(Type.String({ format: 'date-time' })),
          originallyPublishedStartDate: Type.Optional(Type.String({ format: 'date-time' })),
          originallyPublishedEndDate: Type.Optional(Type.String({ format: 'date-time' })),
          durationMin: Type.Optional(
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
          durationMax: Type.Optional(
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
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
        },
        '500': { description: 'search index unavailable' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
          start: Type.Optional(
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
          count: Type.Optional(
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
          searchTarget: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('search-index')]),
          ),
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          host: Type.Optional(Type.String()),
          handles: Type.Optional(Type.Any()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '500': { description: 'search index unavailable' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
          start: Type.Optional(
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
          count: Type.Optional(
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
          searchTarget: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('search-index')]),
          ),
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          host: Type.Optional(Type.String()),
          uuids: Type.Optional(Type.Any()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlockStatusSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accounts: Type.Optional(Type.Array(Type.String())),
          hosts: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AccountBlockSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.String({
            description: 'Account name to block (format: name@host)',
            examples: ['user@example.com'],
          }),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ accountName: Type.String({ examples: ['user@example.com'] }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ServerBlockSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'authentication required' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          host: Type.String({ description: 'Server host to block', examples: ['example.com'] }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ host: Type.String({ examples: ['example.com'] }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(AccountBlockSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          subscriptionName: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.String({
            description: 'account to block, in the form `username@domain`',
            examples: ['chocobozzz@example.org'],
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(ServerBlockSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          subscriptionName: Type.Optional(Type.String()),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ host: Type.String({ description: 'server domain to block' }) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ host: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(BlocklistSubscriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BlocklistSubscriptionSchema)),
            },
          },
        },
        '409': { description: 'subscription already exists' },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutoMuteListSchema)) },
          },
        },
        '403': { description: 'public log is disabled' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ startDate: Type.String({ format: 'date-time' }) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ host: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          redundancyAllowed: Type.Boolean({
            description: "allow mirroring of the host's local videos",
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoRedundancySchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          target: Type.Union([Type.Literal('my-videos'), Type.Literal('remote-videos')]),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Literal('name')),
        }),
      ),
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
    validator('json', toStandardSchemaV1(Type.Object({ videoId: Type.Unknown() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ redundancyId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerStatsSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          fromName: Type.String({ description: 'Display name of the sender' }),
          fromEmail: Type.String({ format: 'email', description: 'Email address of the sender' }),
          subject: Type.Optional(Type.String({ description: 'Subject of the message' })),
          body: Type.String({ description: 'Message body' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ip: Type.Optional(Type.String()),
                    activityPubMessagesWaiting: Type.Optional(Type.Integer()),
                    secondariesUp: Type.Optional(
                      Type.Integer({
                        description: 'Number of secondary processes that recently sent a heartbeat',
                      }),
                    ),
                    processes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String()),
                          role: Type.Optional(
                            Type.Union([Type.Literal('primary'), Type.Literal('secondary')]),
                          ),
                          hostname: Type.Optional(Type.String()),
                          pid: Type.Optional(Type.Integer()),
                          version: Type.Optional(Type.String()),
                          startedAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'When the process started to serve requests',
                            }),
                          ),
                          lastSeenAt: Type.Optional(Type.String({ format: 'date-time' })),
                        }),
                        {
                          description:
                            'Processes of the platform that recently sent a heartbeat, the primary first',
                        },
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            command: Type.Union([
              Type.Literal('remove-dandling-resumable-uploads'),
              Type.Literal('remove-expired-user-exports'),
              Type.Literal('process-video-stats-buffer'),
              Type.Literal('process-video-viewers'),
              Type.Literal('process-update-videos-scheduler'),
              Type.Literal('process-video-channel-sync-latest'),
              Type.Literal('process-remove-old-stats'),
              Type.Literal('process-video-files-lifecycle'),
            ]),
          }),
          Type.Object({
            command: Type.Literal('test-emails'),
            email: Type.String({ format: 'email' }),
          }),
        ]),
      ),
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
    validator('json', toStandardSchemaV1(SendClientLogSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(AuditLogSchema, { description: 'Default `array` format' }),
                    Type.Object(
                      {
                        total: Type.Optional(Type.Integer({ examples: [1] })),
                        data: Type.Optional(Type.Array(AuditLogSchema)),
                      },
                      { description: '`list` format' },
                    ),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('array'), Type.Literal('list')], { default: 'array' }),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('-createdAt'), Type.Literal('createdAt')])),
          search: Type.Optional(Type.String()),
          entityType: Type.Optional(AuditLogEntityTypeSchema),
          entityId: Type.Optional(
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
          action: Type.Optional(AuditLogActionSchema),
          startDate: Type.Optional(Type.String({ format: 'date-time' })),
          endDate: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PluginResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pluginType: Type.Optional(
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
          uninstalled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PluginResponseSchema)) },
          },
        },
        '503': { description: 'plugin index unavailable' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          pluginType: Type.Optional(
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
          currentPeerTubeEngine: Type.Optional(Type.String()),
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }),
              currentPassword: Type.Optional(CurrentPasswordSchema),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { path: Type.String(), currentPassword: Type.Optional(CurrentPasswordSchema) },
            { additionalProperties: false },
          ),
        ]),
      ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }),
              currentPassword: Type.Optional(CurrentPasswordSchema),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { path: Type.String(), currentPassword: Type.Optional(CurrentPasswordSchema) },
            { additionalProperties: false },
          ),
        ]),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          npmName: Type.String({
            description: 'name of the plugin/theme in its package.json',
            examples: ['peertube-plugin-auth-ldap'],
          }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PluginSchema)) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ settings: Type.Optional(Type.Any()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '404': { description: 'plugin not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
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
    validator('json', toStandardSchemaV1(PlaybackMetricCreateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          registrationTokenId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(RunnerRegistrationTokenSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Literal('createdAt')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer({ description: 'Runner id' })),
                    runnerToken: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          registrationToken: Type.String(),
          name: Type.String(),
          description: Type.Optional(Type.String()),
          version: Type.Optional(RunnerVersionSchema),
        }),
      ),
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
    validator('json', toStandardSchemaV1(Type.Object({ runnerToken: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          runnerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ runnerToken: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(RunnerSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.Literal('createdAt')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    availableJobs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          uuid: Type.Optional(UUIDv4Schema),
                          type: Type.Optional(RunnerJobTypeSchema),
                          payload: Type.Optional(RunnerJobPayloadSchema),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          runnerToken: Type.String(),
          jobTypes: Type.Optional(
            Type.Array(Type.String(), { description: 'Filter jobs depending on their types' }),
          ),
          version: Type.Optional(RunnerVersionSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    job: Type.Optional(
                      Type.Intersect([
                        RunnerJobSchema,
                        Type.Object({ jobToken: Type.Optional(Type.String()) }),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
    validator('json', toStandardSchemaV1(Type.Object({ runnerToken: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          runnerToken: Type.String(),
          jobToken: Type.String(),
          reason: Type.String({ description: 'Why the runner aborts this job' }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          runnerToken: Type.String(),
          jobToken: Type.String(),
          progress: Type.Optional(
            Type.Integer({ description: 'Update job progression percentage (optional)' }),
          ),
          payload: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  type: Type.Optional(
                    Type.Union([Type.Literal('add-chunk'), Type.Literal('remove-chunk')]),
                  ),
                  masterPlaylistFile: Type.Optional(Type.String()),
                  resolutionPlaylistFile: Type.Optional(Type.String()),
                  resolutionPlaylistFilename: Type.Optional(Type.String()),
                  videoChunkFile: Type.Optional(Type.String()),
                  videoChunkFilename: Type.Optional(Type.String()),
                },
                { description: 'Provide live transcoding chunks update' },
              ),
            ]),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          runnerToken: Type.String(),
          jobToken: Type.String(),
          message: Type.String({ description: 'Why the runner failed to process this job' }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          runnerToken: Type.String(),
          jobToken: Type.String(),
          payload: Type.Union([
            Type.Object({ videoFile: Type.Optional(Type.String()) }),
            Type.Object({
              videoFile: Type.Optional(Type.String()),
              resolutionPlaylistFile: Type.Optional(Type.String()),
            }),
            Type.Object({ videoFile: Type.Optional(Type.String()) }),
            Type.Object({}),
          ]),
        }),
      ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ runnerToken: Type.String(), jobToken: Type.String() })),
    ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ runnerToken: Type.String(), jobToken: Type.String() })),
    ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ runnerToken: Type.String(), jobToken: Type.String() })),
    ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ runnerToken: Type.String(), jobToken: Type.String() })),
    ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': { description: 'the file is not associated with this edition task' },
        '403': { description: 'the job is not associated with this video' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            UUIDv4Schema,
            ShortUUIDSchema,
          ]),
          filename: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ runnerToken: Type.String(), jobToken: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ jobUUID: UUIDv4Schema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(RunnerJobAdminSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(
            Type.Union([
              Type.Literal('updatedAt'),
              Type.Literal('createdAt'),
              Type.Literal('priority'),
              Type.Literal('state'),
              Type.Literal('progress'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          stateOneOf: Type.Optional(Type.Array(RunnerJobStateSchema)),
          typeOneOf: Type.Optional(Type.Array(RunnerJobTypeSchema)),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentAutoTagPoliciesSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          review: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Auto tags that automatically set the comment in review state',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutomaticTagAvailableSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutomaticTagAvailableSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoAutoTagPoliciesSchema)),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          autoBlock: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Auto tags that will automatically block videos matching these tags',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(WatchedWordsListsSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    watchedWordsList: Type.Optional(
                      Type.Object({ id: Type.Optional(Type.Integer()) }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          listName: Type.Optional(Type.String()),
          words: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountName: Type.String(), listId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          listName: Type.Optional(Type.String()),
          words: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountName: Type.String(), listId: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(WatchedWordsListsSchema)),
                  }),
                ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    watchedWordsList: Type.Optional(
                      Type.Object({ id: Type.Optional(Type.Integer()) }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          listName: Type.Optional(Type.String()),
          words: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ listId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          listName: Type.Optional(Type.String()),
          words: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ listId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(WatchedWordsSubscriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchedWordsSubscriptionSchema)),
            },
          },
        },
        '400': { description: 'cannot fetch or parse watched words URL' },
        '409': {
          description:
            'subscription already exists or watched words list with fetched name already exists',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(WatchedWordsSubscriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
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
          count: Type.Optional(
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
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WatchedWordsSubscriptionSchema)),
            },
          },
        },
        '400': { description: 'cannot fetch or parse watched words URL' },
        '409': {
          description:
            'subscription already exists or watched words list with fetched name already exists',
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Union([
            Type.String({ description: 'Language code to set', examples: ['en-US'] }),
            Type.Null(),
          ]),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          language: Type.Union([
            Type.String({
              description: 'Language code to set, or `null` to clear the preference',
              examples: ['en-US'],
            }),
            Type.Null(),
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(Type.Integer({ examples: [1] })),
                    data: Type.Optional(Type.Array(VideoChannelCollaboratorSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ collaborator: Type.Optional(VideoChannelCollaboratorSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accountHandle: Type.Optional(
            Type.String({ description: 'Local user username to invite' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
          collaboratorId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
          collaboratorId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
          collaboratorId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
