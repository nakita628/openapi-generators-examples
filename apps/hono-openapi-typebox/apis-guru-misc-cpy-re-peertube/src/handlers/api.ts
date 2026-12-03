import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  LiveVideoLatencyModeSchema,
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
  VideoPlaylistPrivacySetSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoScheduledUpdateSchema,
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
    '/api/v1/abuses',
    describeRoute({
      operationId: 'getAbuses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AbuseSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
      responses: {
        '200': {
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
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(
            Type.Object({
              id: Type.Optional(Type.Integer({ description: 'Account id to report' })),
            }),
          ),
          comment: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
          predefinedReasons: Type.Optional(PredefinedAbuseReasonsSchema),
          reason: Type.String({
            minLength: 2,
            maxLength: 3000,
            description: 'Reason why the user reports this video',
          }),
          video: Type.Optional(
            Type.Object({
              endAt: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Timestamp in the video that marks the ending of the report',
                }),
              ),
              id: Type.Optional(Type.Unknown()),
              startAt: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Timestamp in the video that marks the beginning of the report',
                }),
              ),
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
          moderationComment: Type.Optional(
            Type.String({
              minLength: 2,
              maxLength: 3000,
              description: 'Update the report comment visible only to the moderation team',
            }),
          ),
          state: Type.Optional(AbuseStateSetSchema),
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AbuseMessageSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete an abuse message',
      tags: ['Abuses'],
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
  .get(
    '/api/v1/accounts',
    describeRoute({
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List accounts',
      tags: ['Accounts'],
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
    '/api/v1/accounts/:name',
    describeRoute({
      operationId: 'getAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'successful operation',
        },
        '404': { description: 'account not found' },
      },
      summary: 'Get an account',
      tags: ['Accounts'],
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
    '/api/v1/accounts/:name/followers',
    describeRoute({
      operationId: 'getAccountFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(FollowSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
    '/api/v1/accounts/:name/ratings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoRatingSchema))),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List ratings of an account',
      tags: ['Accounts'],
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
    '/api/v1/accounts/:name/video-channel-syncs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoChannelSyncListSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List the synchronizations of video channels of an account',
      tags: ['Video Channels', 'Channels Sync', 'Accounts'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List video channels of an account',
      tags: ['Video Channels', 'Accounts'],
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
    '/api/v1/accounts/:name/video-playlists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/videos',
    describeRoute({
      operationId: 'getAccountVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List videos of an account',
      tags: ['Accounts', 'Video'],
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
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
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
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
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
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocklist/status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BlockStatusSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get block status of accounts/hosts',
      tags: ['Account Blocks', 'Server Blocks'],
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
    '/api/v1/config',
    describeRoute({
      operationId: 'getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { nightly: { externalValue: 'https://peertube2.cpy.re/api/v1/config' } },
              schema: resolver(toStandardSchemaV1(ServerConfigSchema)),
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
              schema: resolver(toStandardSchemaV1(ServerConfigAboutSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerConfigCustomSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomHomepageSchema)) },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(JobSchema, { maxItems: 100 })),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
          jobType: Type.Optional(
            Type.Union([
              Type.Literal('activitypub-follow'),
              Type.Literal('activitypub-http-broadcast'),
              Type.Literal('activitypub-http-fetcher'),
              Type.Literal('activitypub-http-unicast'),
              Type.Literal('email'),
              Type.Literal('video-transcoding'),
              Type.Literal('video-file-import'),
              Type.Literal('video-import'),
              Type.Literal('videos-views-stats'),
              Type.Literal('activitypub-refresher'),
              Type.Literal('video-redundancy'),
              Type.Literal('video-live-ending'),
              Type.Literal('video-channel-import'),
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
    '/api/v1/metrics/playback',
    describeRoute({
      description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
      responses: { '204': { description: 'successful operation' } },
      summary: 'Create playback metrics',
      tags: ['Stats'],
    }),
    validator('json', toStandardSchemaV1(PlaybackMetricCreateSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthClientSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PluginResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List plugins',
      tags: ['Plugins'],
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
      operationId: 'getAvailablePlugins',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PluginResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            { npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) },
            { additionalProperties: false },
          ),
          Type.Object({ path: Type.String() }, { additionalProperties: false }),
        ]),
      ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            { npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) },
            { additionalProperties: false },
          ),
          Type.Object({ path: Type.String() }, { additionalProperties: false }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName',
    describeRoute({
      operationId: 'getPlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PluginSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
          description: 'successful operation',
        },
        '404': { description: 'plugin not found' },
      },
      summary: "Get a plugin's public settings",
      tags: ['Plugins'],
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
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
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
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ npmName: Type.String({ examples: ['peertube-plugin-auth-ldap'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ settings: Type.Optional(Type.Any()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-channels',
    describeRoute({
      operationId: 'searchChannels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
          description: 'successful operation',
        },
        '500': { description: 'search index unavailable' },
      },
      summary: 'Search channels',
      tags: ['Search'],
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/videos',
    describeRoute({
      operationId: 'searchVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
        '500': { description: 'search index unavailable' },
      },
      summary: 'Search videos',
      tags: ['Search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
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
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          uuids: Type.Optional(Type.Any()),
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
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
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
          searchTarget: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('search-index')]),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('-duration'),
              Type.Literal('-createdAt'),
              Type.Literal('-publishedAt'),
              Type.Literal('-views'),
              Type.Literal('-likes'),
              Type.Literal('-match'),
            ]),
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
    '/api/v1/server/audit-logs',
    describeRoute({
      operationId: 'getInstanceAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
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
      responses: {
        '201': { description: 'successful operation' },
        '404': { description: 'account or account block does not exist' },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Unblock an account by its handle',
      tags: ['Account Blocks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountName: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({ host: Type.String({ description: 'server domain to block' }) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ host: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(FollowSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ nameWithHost: Type.String({ format: 'email' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ nameWithHost: Type.String({ format: 'email' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ nameWithHost: Type.String({ format: 'email' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(FollowSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
      toStandardSchemaV1(
        Type.Object({
          handles: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          hosts: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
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
    validator('param', toStandardSchemaV1(Type.Object({ hostOrHandle: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/logs',
    describeRoute({
      operationId: 'getInstanceLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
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
    validator('json', toStandardSchemaV1(SendClientLogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/redundancy/videos',
    describeRoute({
      operationId: 'getMirroredVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoRedundancySchema))),
            },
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
    validator('json', toStandardSchemaV1(Type.Object({ videoId: Type.Unknown() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ redundancyId: Type.String() }))),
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
    '/api/v1/server/stats',
    describeRoute({
      description: 'Get instance public statistics. This endpoint is cached.',
      operationId: 'getInstanceStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerStatsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['admin'] }],
      summary: 'List users',
      tags: ['Users'],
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
      operationId: 'addUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddUserResponseSchema)) },
          },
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
    validator('json', toStandardSchemaV1(AddUserSchema)),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ email: Type.String({ description: 'User email' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me',
    describeRoute({
      operationId: 'getUserInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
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
    validator('json', toStandardSchemaV1(UpdateMeSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(AbuseSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ avatars: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          avatarfile: Type.Optional(Type.String({ description: 'The file to upload' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/history/videos',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List watched videos history',
      tags: ['My History'],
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
      toStandardSchemaV1(
        Type.Object({
          videoId: Codec(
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
    '/api/v1/users/me/notification-settings',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update my notification settings',
      tags: ['My Notifications'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          abuseAsModerator: Type.Optional(NotificationSettingValueSchema),
          autoInstanceFollowing: Type.Optional(NotificationSettingValueSchema),
          blacklistOnMyVideo: Type.Optional(NotificationSettingValueSchema),
          commentMention: Type.Optional(NotificationSettingValueSchema),
          myVideoImportFinished: Type.Optional(NotificationSettingValueSchema),
          myVideoPublished: Type.Optional(NotificationSettingValueSchema),
          newCommentOnMyVideo: Type.Optional(NotificationSettingValueSchema),
          newFollow: Type.Optional(NotificationSettingValueSchema),
          newInstanceFollower: Type.Optional(NotificationSettingValueSchema),
          newUserRegistration: Type.Optional(NotificationSettingValueSchema),
          newVideoFromSubscription: Type.Optional(NotificationSettingValueSchema),
          videoAutoBlacklistAsModerator: Type.Optional(NotificationSettingValueSchema),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationListResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'List my notifications',
      tags: ['My Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Mark notifications as read by their id',
      tags: ['My Notifications'],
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get my user subscriptions',
      tags: ['My Subscriptions'],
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
    '/api/v1/users/me/subscriptions',
    describeRoute({
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['user'] }],
      summary: 'Add subscription to my user',
      tags: ['My Subscriptions'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get if subscriptions exist for my user',
      tags: ['My Subscriptions'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'List videos of subscriptions of my user',
      tags: ['My Subscriptions', 'Videos'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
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
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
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
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get subscription of my user',
      tags: ['My Subscriptions'],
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
      responses: { '200': { description: 'successful operation' } },
      security: [{ OAuth2: ['user'] }],
      summary: 'Delete subscription of my user',
      tags: ['My Subscriptions'],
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
    '/api/v1/users/me/video-playlists/videos-exist',
    describeRoute({
      responses: {
        '200': {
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
                          startTimestamp: Type.Optional(Type.Integer()),
                          stopTimestamp: Type.Optional(Type.Integer()),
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
    '/api/v1/users/me/video-quota-used',
    describeRoute({
      responses: {
        '200': {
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get videos of my user',
      tags: ['My User', 'Videos'],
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
    '/api/v1/users/me/videos/imports',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoImportsListSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: ['user'] }],
      summary: 'Get video imports of my user',
      tags: ['Videos', 'My User'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/:videoId/rating',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetMeVideoRatingSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get rate of my user for a video',
      tags: ['My User', 'Video Rates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          videoId: Codec(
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
    validator('json', toStandardSchemaV1(RegisterUserSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(UserRegistrationSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
        }),
      ),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.String({ description: 'Registration email' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/request',
    describeRoute({
      description: 'Signup has to be enabled and require approval on the instance',
      operationId: 'requestRegistration',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRegistrationSchema)) },
          },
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
    validator('json', toStandardSchemaV1(UserRegistrationRequestSchema)),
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
      operationId: 'rejectRegistration',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin', 'moderator'] }],
      summary: 'Reject registration',
      tags: ['Register'],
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
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.Optional(
                      Type.String({
                        description: 'valid for 1 day',
                        examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
                      }),
                    ),
                    expires_in: Type.Optional(Type.Integer({ minimum: 0, examples: [14399] })),
                    refresh_token: Type.Optional(
                      Type.String({
                        description: 'valid for 2 weeks',
                        examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
                      }),
                    ),
                    refresh_token_expires_in: Type.Optional(
                      Type.Integer({ minimum: 0, examples: [1209600] }),
                    ),
                    token_type: Type.Optional(Type.String({ examples: ['Bearer'] })),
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
  .get(
    '/api/v1/users/:id',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([UserSchema, UserWithStatsSchema]))),
            },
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
      operationId: 'putUser',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a user',
      tags: ['Users'],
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
      operationId: 'delUser',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: ['admin'] }],
      summary: 'Delete a user',
      tags: ['Users'],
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
          otpToken: Type.String({ description: 'OTP token generated by the app' }),
          requestToken: Type.String({ description: 'Token to identify the two factor request' }),
        }),
      ),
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
    '/api/v1/users/:id/two-factor/request',
    describeRoute({
      description: 'Request two factor authentication for a user',
      operationId: 'requestTwoFactor',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RequestTwoFactorResponseSchema))),
            },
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
          isPendingEmail: Type.Optional(Type.Boolean()),
          verificationString: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ videoChannelSync: Type.Optional(VideoChannelSyncSchema) }),
                ),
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
    validator('json', toStandardSchemaV1(VideoChannelSyncCreateSchema)),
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
      operationId: 'triggerVideoChannelSync',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary:
        'Triggers the channel synchronization job, fetching all the videos from the remote channel',
      tags: ['Channels Sync'],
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
    '/api/v1/video-channels',
    describeRoute({
      operationId: 'getVideoChannels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelListSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List video channels',
      tags: ['Video Channels'],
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
      operationId: 'addVideoChannel',
      responses: {
        '200': {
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
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Create a video channel',
      tags: ['Video Channels'],
    }),
    validator('json', toStandardSchemaV1(VideoChannelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle',
    describeRoute({
      operationId: 'getVideoChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoChannelSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get a video channel',
      tags: ['Video Channels'],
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
      operationId: 'putVideoChannel',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a video channel',
      tags: ['Video Channels'],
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
      operationId: 'delVideoChannel',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete a video channel',
      tags: ['Video Channels'],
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
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ avatars: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
    '/api/v1/video-channels/:channelHandle/banner',
    describeRoute({
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete channel banner',
      tags: ['Video Channels'],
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ banners: Type.Optional(Type.Array(ActorImageSchema)) }),
                ),
              ),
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
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    describeRoute({
      operationId: 'getVideoChannelFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(FollowSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
      toStandardSchemaV1(
        Type.Object({
          channelHandle: Type.String({ examples: ['my_username | my_username@example.com'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ImportVideosInChannelCreateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    describeRoute({
      operationId: 'getVideoChannelVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List videos of a video channel',
      tags: ['Video', 'Video Channels'],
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
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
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
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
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
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoPlaylistSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
      description: 'If the video playlist is set as public, `videoChannelId` is mandatory.',
      operationId: 'addPlaylist',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    videoPlaylist: Type.Optional(
                      Type.Object({
                        id: Type.Optional(IdSchema),
                        shortUUID: Type.Optional(Type.Unknown()),
                        uuid: Type.Optional(UUIDv4Schema),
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
      summary: 'Create a video playlist',
      tags: ['Video Playlists'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              minLength: 3,
              maxLength: 1000,
              description: 'Video playlist description',
            }),
          ),
          displayName: Type.String({
            minLength: 1,
            maxLength: 120,
            description: 'Video playlist display name',
          }),
          privacy: Type.Optional(VideoPlaylistPrivacySetSchema),
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Video playlist thumbnail file' }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoPlaylistSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get a video playlist',
      tags: ['Video Playlists'],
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
      description:
        'If the video playlist is set as public, the playlist must have a assigned channel.',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Update a video playlist',
      tags: ['Video Playlists'],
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
          description: Type.Optional(Type.String({ description: 'Video playlist description' })),
          displayName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 120,
              description: 'Video playlist display name',
            }),
          ),
          privacy: Type.Optional(VideoPlaylistPrivacySetSchema),
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Video playlist thumbnail file' }),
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
      operationId: 'getVideoPlaylistVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List videos of a playlist',
      tags: ['Videos', 'Video Playlists'],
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
      operationId: 'addVideoPlaylistVideo',
      responses: {
        '200': {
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
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Add a video in a playlist',
      tags: ['Videos', 'Video Playlists'],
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
          startTimestamp: Type.Optional(
            Type.Integer({ description: 'Start the video at this specific timestamp' }),
          ),
          stopTimestamp: Type.Optional(
            Type.Integer({ description: 'Stop the video at this specific timestamp' }),
          ),
          videoId: Type.Union([Type.Unknown(), Type.Unknown()], {
            description: 'Video to add in the playlist',
          }),
        }),
      ),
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
          startPosition: Type.Integer({
            minimum: 1,
            description: 'Start position of the element to reorder',
          }),
        }),
      ),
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
      operationId: 'delVideoPlaylistVideo',
      responses: { '204': { description: 'successful operation' } },
      security: [{ OAuth2: [] }],
      summary: 'Delete an element from a playlist',
      tags: ['Video Playlists'],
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
    '/api/v1/videos',
    describeRoute({
      operationId: 'getVideos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoListResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'List videos',
      tags: ['Video'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          tagsOneOf: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 5 })]),
          ),
          tagsAllOf: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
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
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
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
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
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
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipCount: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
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
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('-duration'),
                Type.Literal('-createdAt'),
                Type.Literal('-publishedAt'),
                Type.Literal('-views'),
                Type.Literal('-likes'),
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoBlacklistSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Union([
            Type.Object({ targetUrl: Type.Unknown() }),
            Type.Object({ magnetUri: Type.Unknown() }),
            Type.Object({ torrentfile: Type.Unknown() }),
          ]),
          Type.Object({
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
            commentsEnabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            description: Type.Optional(
              Type.String({
                description: 'Video description',
                examples: [
                  '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                ],
              }),
            ),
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
            language: Type.Optional(VideoLanguageSetSchema),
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
            name: Type.String({
              minLength: 3,
              maxLength: 120,
              description: 'Video name',
              examples: ['What is PeerTube?'],
            }),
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
            originallyPublishedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Date when the content was originally published',
              }),
            ),
            previewfile: Type.Optional(Type.String({ description: 'Video preview file' })),
            privacy: Type.Optional(VideoPrivacySetSchema),
            scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
            support: Type.Optional(
              Type.String({
                description: 'A text tell the audience how to support the video creator',
                examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
              }),
            ),
            tags: Type.Optional(
              Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
                minItems: 1,
                maxItems: 5,
                uniqueItems: true,
                description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
                examples: [['framasoft', 'peertube']],
              }),
            ),
            thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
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
          }),
        ]),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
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
          channelId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          commentsEnabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(Type.String({ description: 'Live video/replay description' })),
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
          language: Type.Optional(VideoLanguageSetSchema),
          latencyMode: Type.Optional(LiveVideoLatencyModeSchema),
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
          name: Type.String({
            minLength: 3,
            maxLength: 120,
            description: 'Live video/replay name',
          }),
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
          previewfile: Type.Optional(
            Type.String({ description: 'Live video/replay preview file' }),
          ),
          privacy: Type.Optional(VideoPrivacySetSchema),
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
          support: Type.Optional(
            Type.String({
              description: 'A text tell the audience how to support the creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
              minItems: 1,
              maxItems: 5,
              description:
                'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
            }),
          ),
          thumbnailfile: Type.Optional(
            Type.String({ description: 'Live video/replay thumbnail file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id',
    describeRoute({
      operationId: 'getLiveId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveVideoResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get information about a live',
      tags: ['Live Videos', 'Video'],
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
      description: 'List all sessions created in a particular live',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(LiveVideoSessionResponseSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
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
            commentsEnabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            description: Type.Optional(
              Type.String({
                description: 'Video description',
                examples: [
                  '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                ],
              }),
            ),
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
            language: Type.Optional(VideoLanguageSetSchema),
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
            name: Type.String({
              minLength: 3,
              maxLength: 120,
              description: 'Video name',
              examples: ['What is PeerTube?'],
            }),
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
            originallyPublishedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Date when the content was originally published',
              }),
            ),
            previewfile: Type.Optional(Type.String({ description: 'Video preview file' })),
            privacy: Type.Optional(VideoPrivacySetSchema),
            scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
            support: Type.Optional(
              Type.String({
                description: 'A text tell the audience how to support the video creator',
                examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
              }),
            ),
            tags: Type.Optional(
              Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
                minItems: 1,
                maxItems: 5,
                uniqueItems: true,
                description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
                examples: [['framasoft', 'peertube']],
              }),
            ),
            thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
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
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the upload of a video',
      operationId: 'uploadResumable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoUploadResponseSchema)) },
          },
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
    '/api/v1/videos/:id',
    describeRoute({
      operationId: 'getVideo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoDetailsSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get a video',
      tags: ['Video'],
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
          commentsEnabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(Type.String({ description: 'Video description' })),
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
          language: Type.Optional(VideoLanguageSetSchema),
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
          name: Type.Optional(
            Type.String({ minLength: 3, maxLength: 120, description: 'Video name' }),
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
          originallyPublishedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Date when the content was originally published',
            }),
          ),
          previewfile: Type.Optional(Type.String({ description: 'Video preview file' })),
          privacy: Type.Optional(VideoPrivacySetSchema),
          scheduleUpdate: Type.Optional(VideoScheduledUpdateSchema),
          support: Type.Optional(
            Type.String({
              description: 'A text tell the audience how to support the video creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String({ minLength: 2, maxLength: 30 }), {
              minItems: 1,
              maxItems: 5,
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
            }),
          ),
          thumbnailfile: Type.Optional(Type.String({ description: 'Video thumbnail file' })),
          waitTranscoding: Type.Optional(
            Type.String({
              description: 'Whether or not we wait transcoding before publish the video',
            }),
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
      operationId: 'getVideoCaptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(VideoCaptionSchema)),
                    total: Type.Optional(Type.Integer({ examples: [1] })),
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
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List threads of a video',
      tags: ['Video Comments'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadPostResponseSchema)),
            },
          },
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoCommentThreadTreeSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get a thread',
      tags: ['Video Comments'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CommentThreadPostResponseSchema)),
            },
          },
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
    validator('json', toStandardSchemaV1(Type.Object({ text: Type.Unknown() }))),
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
  .get(
    '/api/v1/videos/:id/description',
    describeRoute({
      operationId: 'getVideoDesc',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.String({
                      minLength: 3,
                      maxLength: 10000,
                      examples: [
                        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
                      ],
                    }),
                    Type.Null(),
                  ]),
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
    validator('form', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
    '/api/v1/videos/:id/live-session',
    describeRoute({
      description:
        'If the video is a replay of a live, you can find the associated live session using this endpoint',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LiveVideoSessionResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get live session of a replay',
      tags: ['Live Videos'],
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
        Type.Object({ rating: Type.Union([Type.Literal('like'), Type.Literal('dislike')]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/source',
    describeRoute({
      operationId: 'getVideoSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoSourceSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Get video source file metadata',
      tags: ['Video'],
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
    '/api/v1/videos/:id/stats/overall',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsOverallSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get overall stats of a video',
      tags: ['Video Stats'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsRetentionSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get retention stats of a video',
      tags: ['Video Stats'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoStatsTimeserieSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get timeserie stats of a video',
      tags: ['Video Stats'],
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
        Type.Array(
          Type.Union([
            Type.Object({
              name: Type.Optional(Type.Literal('cut')),
              options: Type.Optional(
                Type.Object({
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoTokenResponseSchema)) },
          },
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
          transcodingType: Type.Union([Type.Literal('hls'), Type.Literal('webtorrent')]),
        }),
      ),
    ),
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
