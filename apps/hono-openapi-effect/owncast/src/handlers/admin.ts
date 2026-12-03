import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseAPIResponseSchema,
  UsersSchema,
  PaginatedUsersSchema,
  FollowerSchema,
  FollowersSchema,
  PaginatedFollowersSchema,
  FederatedServerSchema,
  ChatMessagesSchema,
  SocialHandleSchema,
  ExternalActionSchema,
  StreamOutputVariantSchema,
  StreamHealthOverviewSchema,
  BrowserNotificationConfigurationSchema,
  DiscordNotificationConfigurationSchema,
  S3InfoSchema,
  StreamKeySchema,
  TimestampedValueSchema,
  ViewerSchema,
  PlaybackClientSchema,
  CollectedMetricsSchema,
  ChatClientsSchema,
  IPAddressSchema,
  WebhookSchema,
  WebhookEventTypeSchema,
  ExternalAPIUserSchema,
  MessageVisibilityUpdateSchema,
  PaginatedFederatedActivitySchema,
  AdminStatusSchema,
  AdminServerConfigSchema,
  AdminLogSchema,
  AdminConfigValueSchema,
  _204Response,
  _400Response,
  DefaultResponse,
  _401BasicAuthResponse,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/status',
    describeRoute({
      summary: 'Get current inboard broadcaster',
      operationId: 'StatusAdmin',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Gives the status of the system',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AdminStatusSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/status',
    describeRoute({
      operationId: 'StatusAdminOptions',
      tags: ['Objects'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/disconnect',
    describeRoute({
      summary: 'Disconnect inbound stream',
      operationId: 'DisconnectInboundConnection',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Contains information about disconnection status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/disconnect',
    describeRoute({
      operationId: 'DisconnectInboundConnectionOptions',
      tags: ['Objects', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/serverconfig',
    describeRoute({
      summary: 'Get the current server config',
      operationId: 'GetServerConfig',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Current server config',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminServerConfigSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/serverconfig',
    describeRoute({
      operationId: 'GetServerConfigOptions',
      tags: ['Objects'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/viewersOverTime',
    describeRoute({
      summary: 'Get viewer count over time',
      operationId: 'GetViewersOverTime',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Viewer count over time',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimestampedValueSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ windowStart: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/viewersOverTime',
    describeRoute({
      operationId: 'GetViewersOverTimeOptions',
      tags: ['Objects'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/viewers',
    describeRoute({
      summary: 'Get active viewers',
      operationId: 'GetActiveViewers',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of active viewers',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ViewerSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/viewers',
    describeRoute({
      operationId: 'GetActiveViewersOptions',
      tags: ['Objects', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/viewers/playback',
    describeRoute({
      summary: 'Get the playback clients of active viewers with their current playback health',
      description:
        'One entry per playback client currently watching, with the most recent playback measurements\nfor that client. Clients that report CMCD are identified by their player-supplied session ID,\nwhich distinguishes players sharing an address; every other client is identified the same way\nviewers are. A viewer with no playback measurements is still listed, with a null `playback`.',
      operationId: 'GetPlaybackClients',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of active playback clients',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlaybackClientSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/viewers/playback',
    describeRoute({
      operationId: 'GetPlaybackClientsOptions',
      tags: ['Objects', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/hardwarestats',
    describeRoute({
      summary: 'Get the current hardware stats',
      operationId: 'GetHardwareStats',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Current hardware stats',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = StreamHealthOverviewSchema
                    const M1 = CollectedMetricsSchema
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/hardwarestats',
    describeRoute({
      operationId: 'GetHardwareStatsOptions',
      tags: ['Objects'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/chat/clients',
    describeRoute({
      summary: 'Get a detailed list of currently connected chat clients',
      operationId: 'GetConnectedChatClients',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of chat clients',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChatClientsSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/clients',
    describeRoute({
      operationId: 'GetConnectedChatClientsOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/chat/messages',
    describeRoute({
      summary: 'Get all chat messages for the admin, unfiltered',
      operationId: 'GetChatMessagesAdmin',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of chat messages for the admin',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChatMessagesSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/messages',
    describeRoute({
      operationId: 'GetChatMessagesAdminOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/chat/messagevisibility',
    describeRoute({
      summary: 'Update visibility of chat messages',
      operationId: 'UpdateMessageVisibilityAdmin',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Messages updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageVisibilityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/messagevisibility',
    describeRoute({
      operationId: 'UpdateMessageVisibilityAdminOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/chat/users/setenabled',
    describeRoute({
      summary: 'Enable or disable a user',
      operationId: 'UpdateUserEnabledAdmin',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully updated the user',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/setenabled',
    describeRoute({
      operationId: 'UpdateUserEnabledAdminOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/chat/users/disabled',
    describeRoute({
      summary: 'Get a list of disabled users',
      operationId: 'GetDisabledUsers',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of disabled users',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UsersSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/disabled',
    describeRoute({
      operationId: 'GetDisabledUsersOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/chat/users/ipbans/create',
    describeRoute({
      summary: 'Ban an IP address',
      operationId: 'BanIPAddress',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'IP was successfully banned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/ipbans/create',
    describeRoute({
      operationId: 'BanIPAddressOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/chat/users/ipbans/remove',
    describeRoute({
      summary: 'Remove an IP ban',
      operationId: 'UnbanIPAddress',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'IP ban was successfully removed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/ipbans/remove',
    describeRoute({
      operationId: 'UnbanIPAddressOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/chat/users/ipbans',
    describeRoute({
      summary: 'Get all banned IP addresses',
      operationId: 'GetIPAddressBans',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of banned IP addresses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPAddressSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/ipbans',
    describeRoute({
      operationId: 'GetIPAddressBansOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/chat/users/setmoderator',
    describeRoute({
      summary: 'Set moderator status for a user',
      operationId: 'UpdateUserModerator',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Successfully update the moderator status of the user',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          isModerator: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/setmoderator',
    describeRoute({
      operationId: 'UpdateUserModeratorOptions',
      tags: ['Objects', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/chat/users/moderators',
    describeRoute({
      summary: 'Get a list of moderator users',
      operationId: 'GetModerators',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of moderator users',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UsersSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/chat/users/moderators',
    describeRoute({
      operationId: 'GetModeratorsOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      summary: 'Get a paginated list of all users',
      operationId: 'GetUsers',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of users',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedUsersSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
          ),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['all', 'active', 'bots'])),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/users',
    describeRoute({
      operationId: 'GetUsersOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/delete',
    describeRoute({
      summary: 'Permanently delete a user and all of their data',
      operationId: 'DeleteUser',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'User was successfully deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/users/delete',
    describeRoute({
      operationId: 'DeleteUserOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/logs',
    describeRoute({
      summary: 'Get all logs',
      operationId: 'GetLogs',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of logs',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Access-Control-Allow-Credentials': {
              $ref: '#/components/headers/Access-Control-Allow-Credentials',
            },
            'Access-Control-Allow-Headers': {
              $ref: '#/components/headers/Access-Control-Allow-Headers',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AdminLogSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/logs',
    describeRoute({
      operationId: 'GetLogsOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/logs/warnings',
    describeRoute({
      summary: 'Get warning/error logs',
      operationId: 'GetWarnings',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of warnings and errors',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Access-Control-Allow-Credentials': {
              $ref: '#/components/headers/Access-Control-Allow-Credentials',
            },
            'Access-Control-Allow-Headers': {
              $ref: '#/components/headers/Access-Control-Allow-Headers',
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AdminLogSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/logs/warnings',
    describeRoute({
      operationId: 'GetWarningsOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/followers',
    describeRoute({
      summary: 'Get followers',
      operationId: 'GetFollowersAdmin',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Paginated follower count',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedFollowersSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers',
    describeRoute({
      operationId: 'GetFollowersAdminOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/followers/pending',
    describeRoute({
      summary: 'Get a list of pending follow requests',
      operationId: 'GetPendingFollowRequests',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of pending followers',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowersSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers/pending',
    describeRoute({
      operationId: 'GetPendingFollowRequestsOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/followers/blocked',
    describeRoute({
      summary: 'Get a list of rejected or blocked follows',
      operationId: 'GetBlockedAndRejectedFollowers',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of rejected or blocked follows',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowersSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers/blocked',
    describeRoute({
      operationId: 'GetBlockedAndRejectedFollowersOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/followers/directory',
    describeRoute({
      summary: 'Get directories that are featuring/listing this server',
      operationId: 'GetDirectoryFollowers',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of directories featuring this server',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowersSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers/directory',
    describeRoute({
      operationId: 'GetDirectoryFollowersOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/followers/approve',
    describeRoute({
      summary: 'Set the following state of a follower or follow request',
      operationId: 'ApproveFollower',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of rejected or blocked follows',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorIRI: Schema.optionalKey(Schema.String),
          approved: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers/approve',
    describeRoute({
      operationId: 'ApproveFollowerOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/followers/remove',
    describeRoute({
      summary: 'Remove a follower without blocking them (they may follow again)',
      operationId: 'RemoveFollower',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Follower removed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorIRI: Schema.String.annotate({ description: 'IRI of the follower to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/followers/remove',
    describeRoute({
      operationId: 'RemoveFollowerOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/emoji/upload',
    describeRoute({
      summary: 'Upload custom emoji',
      operationId: 'UploadCustomEmoji',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Emoji has been uploaded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base 64 encoded image data' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/emoji/upload',
    describeRoute({
      operationId: 'UploadCustomEmojiOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/emoji/delete',
    describeRoute({
      summary: 'Delete custom emoji',
      operationId: 'DeleteCustomEmoji',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Emoji has been deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/emoji/delete',
    describeRoute({
      operationId: 'DeleteCustomEmojiOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/adminpass',
    describeRoute({
      summary: 'Change the current admin password',
      operationId: 'SetAdminPassword',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Admin password has been updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/adminpass',
    describeRoute({
      operationId: 'SetAdminPasswordOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/streamkeys',
    describeRoute({
      summary: 'Set an array of valid stream keys',
      operationId: 'SetStreamKeys',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Stream keys have been updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamKeySchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/streamkeys',
    describeRoute({
      operationId: 'SetStreamKeysOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/pagecontent',
    describeRoute({
      summary: 'Change the extra page content in memory',
      operationId: 'SetExtraPageContent',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Page content has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/pagecontent',
    describeRoute({
      operationId: 'SetExtraPageContentOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/streamtitle',
    describeRoute({
      summary: 'Change the stream title',
      operationId: 'SetStreamTitle',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Stream title has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/streamtitle',
    describeRoute({
      operationId: 'SetStreamTitleOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/name',
    describeRoute({
      summary: 'Change the server name',
      operationId: 'SetServerName',
      tags: ['Objects', 'Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Server name has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/name',
    describeRoute({
      operationId: 'SetServerNameOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/serversummary',
    describeRoute({
      summary: 'Change the server summary',
      operationId: 'SetServerSummary',
      tags: ['Objects', 'Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Server summary has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/serversummary',
    describeRoute({
      operationId: 'SetServerSummaryOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/offlinemessage',
    describeRoute({
      summary: 'Change the offline message',
      operationId: 'SetCustomOfflineMessage',
      tags: ['Objects', 'Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Offline message has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/offlinemessage',
    describeRoute({
      operationId: 'SetCustomOfflineMessageOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/welcomemessage',
    describeRoute({
      summary: 'Change the welcome message',
      operationId: 'SetServerWelcomeMessage',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Welcome message has been changed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/welcomemessage',
    describeRoute({
      operationId: 'SetServerWelcomeMessageOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/disable',
    describeRoute({
      summary: 'Disable chat',
      operationId: 'SetChatDisabled',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Chat has been disabled',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/disable',
    describeRoute({
      operationId: 'SetChatDisabledOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/joinmessagesenabled',
    describeRoute({
      summary: 'Enable chat for user join messages',
      operationId: 'SetChatJoinMessagesEnabled',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'User join messages has been enabled',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/joinmessagesenabled',
    describeRoute({
      operationId: 'SetChatJoinMessagesEnabledOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/establishedusermode',
    describeRoute({
      summary: 'Enable/disable chat established user mode',
      operationId: 'SetEnableEstablishedChatUserMode',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Chat established user mode updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/establishedusermode',
    describeRoute({
      operationId: 'SetEnableEstablishedChatUserModeOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/forbiddenusernames',
    describeRoute({
      summary: 'Set chat usernames that are not allowed',
      operationId: 'SetForbiddenUsernameList',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Forbidden usernames updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/forbiddenusernames',
    describeRoute({
      operationId: 'SetForbiddenUsernameListOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/suggestedusernames',
    describeRoute({
      summary: 'Set the suggested chat usernames that will be assigned automatically',
      operationId: 'SetSuggestedUsernameList',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Suggested usernames updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/suggestedusernames',
    describeRoute({
      operationId: 'SetSuggestedUsernameListOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/spamprotectionenabled',
    describeRoute({
      summary: 'Set spam protection enabled',
      operationId: 'SetChatSpamProtectionEnabled',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Spam protection enabled updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/spamprotectionenabled',
    describeRoute({
      operationId: 'SetChatSpamProtectionEnabledOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/slurfilterenabled',
    describeRoute({
      summary: 'Set slur filter enabled',
      operationId: 'SetChatSlurFilterEnabled',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Slur filter enabled updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/slurfilterenabled',
    describeRoute({
      operationId: 'SetChatSlurFilterEnabledOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/chat/requireauthentication',
    describeRoute({
      summary: 'Set require authentication for chat',
      operationId: 'SetChatRequireAuthentication',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Require authentication setting updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/chat/requireauthentication',
    describeRoute({
      operationId: 'SetChatRequireAuthenticationOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/video/codec',
    describeRoute({
      summary: 'Set video codec',
      operationId: 'SetVideoCodec',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Video codec updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/video/codec',
    describeRoute({
      operationId: 'SetVideoCodecOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/video/streamlatencylevel',
    describeRoute({
      summary: 'Set the number of video segments and duration per segment in a playlist',
      operationId: 'SetStreamLatencyLevel',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Stream latency updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/video/streamlatencylevel',
    describeRoute({
      operationId: 'SetStreamLatencyLevelOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/video/streamoutputvariants',
    describeRoute({
      summary: 'Set an array of video output configurations',
      operationId: 'SetStreamOutputVariants',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Stream Output Variants updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(StreamOutputVariantSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/video/streamoutputvariants',
    describeRoute({
      operationId: 'SetStreamOutputVariantsOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/appearance',
    describeRoute({
      summary: 'Set style/color/css values',
      operationId: 'SetCustomColorVariableValues',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Appearance updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/appearance',
    describeRoute({
      operationId: 'SetCustomColorVariableValuesOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/logo',
    describeRoute({
      summary: 'Update logo',
      operationId: 'SetLogo',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Logo updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/logo',
    describeRoute({
      operationId: 'SetLogoOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/favicon',
    describeRoute({
      summary: 'Upload custom favicon',
      operationId: 'SetFavicon',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Favicon updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/config/favicon',
    describeRoute({
      summary: 'Reset favicon to default',
      operationId: 'ResetFavicon',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Favicon reset to default',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/favicon',
    describeRoute({
      operationId: 'SetFaviconOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/tags',
    describeRoute({
      summary: 'Update server tags',
      operationId: 'SetTags',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Tags updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/tags',
    describeRoute({
      operationId: 'SetTagsOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/ffmpegpath',
    describeRoute({
      summary: 'Update FFMPEG path',
      operationId: 'SetFfmpegPath',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Path updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/ffmpegpath',
    describeRoute({
      operationId: 'SetFfmpegPathOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/webserverport',
    describeRoute({
      summary: 'Update server port',
      operationId: 'SetWebServerPort',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Port updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/webserverport',
    describeRoute({
      operationId: 'SetWebServerPortOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/webserverip',
    describeRoute({
      summary: 'Update server IP address',
      operationId: 'SetWebServerIP',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'IP Address updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/webserverip',
    describeRoute({
      operationId: 'SetWebServerIPOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/rtmpserverport',
    describeRoute({
      summary: 'Update RTMP post',
      operationId: 'SetRTMPServerPort',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'RTMP port updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/rtmpserverport',
    describeRoute({
      operationId: 'SetRTMPServerPortOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/rtmpserverbindaddress',
    describeRoute({
      summary: 'Update RTMP server bind address',
      operationId: 'SetRTMPServerBindAddress',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'RTMP server bind address updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/rtmpserverbindaddress',
    describeRoute({
      operationId: 'SetRTMPServerBindAddressOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/sockethostoverride',
    describeRoute({
      summary: 'Update websocket host override',
      operationId: 'SetSocketHostOverride',
      tags: ['Internal', 'Admin', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Websocket host override updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/sockethostoverride',
    describeRoute({
      operationId: 'SetSocketHostOverrideOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/videoservingendpoint',
    describeRoute({
      summary: 'Update custom video serving endpoint',
      operationId: 'SetVideoServingEndpoint',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Video Serving Endpoint updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/videoservingendpoint',
    describeRoute({
      operationId: 'SetVideoServingEndpointOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/nsfw',
    describeRoute({
      summary: 'Update NSFW marking',
      operationId: 'SetNSFW',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'NSFW status updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/nsfw',
    describeRoute({
      operationId: 'SetNSFWOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/autoplay',
    describeRoute({
      summary: 'Update autoplay behavior',
      operationId: 'SetAutoplay',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Autoplay setting updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/autoplay',
    describeRoute({
      operationId: 'SetAutoplayOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/directoryenabled',
    describeRoute({
      summary: 'Update directory enabled',
      operationId: 'SetDirectoryEnabled',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Directory Enabled updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/directoryenabled',
    describeRoute({
      operationId: 'SetDirectoryEnabledOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/socialhandles',
    describeRoute({
      summary: 'Update social handles',
      operationId: 'SetSocialHandles',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Social handles updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(SocialHandleSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/socialhandles',
    describeRoute({
      operationId: 'SetSocialHandlesOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/s3',
    describeRoute({
      summary: 'Update S3 configuration',
      operationId: 'SetS3Configuration',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Directory Enabled updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(S3InfoSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/s3',
    describeRoute({
      operationId: 'SetS3ConfigurationOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/serverurl',
    describeRoute({
      summary: 'Update server url',
      operationId: 'SetServerURL',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Server URL updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/serverurl',
    describeRoute({
      operationId: 'SetServerURLOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/externalactions',
    describeRoute({
      summary: 'Update external action links',
      operationId: 'SetExternalActions',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'External Action Links updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(Schema.Array(ExternalActionSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/externalactions',
    describeRoute({
      operationId: 'SetExternalActionsOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/customstyles',
    describeRoute({
      summary: 'Update custom styles',
      operationId: 'SetCustomStyles',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Custom styles updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/customstyles',
    describeRoute({
      operationId: 'SetCustomStylesOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/customjavascript',
    describeRoute({
      summary: 'Update custom JavaScript',
      operationId: 'SetCustomJavascript',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Custom JavaScript updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/customjavascript',
    describeRoute({
      operationId: 'SetCustomJavascriptOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/hideviewercount',
    describeRoute({
      summary: 'Update hide viewer count',
      operationId: 'SetHideViewerCount',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Hide viewer count updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/hideviewercount',
    describeRoute({
      operationId: 'SetHideViewerCountOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/disablesearchindexing',
    describeRoute({
      summary: 'Update search indexing',
      operationId: 'SetDisableSearchIndexing',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Search Indexing updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/disablesearchindexing',
    describeRoute({
      operationId: 'SetDisableSearchIndexingOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/enable',
    describeRoute({
      summary: 'Enable/disable federation features',
      operationId: 'SetFederationEnabled',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation features enabled/disabled',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/enable',
    describeRoute({
      operationId: 'SetFederationEnabledOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/private',
    describeRoute({
      summary: 'Set if federation activities are private',
      operationId: 'SetFederationActivityPrivate',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Private status set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/private',
    describeRoute({
      operationId: 'SetFederationActivityPrivateOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/showengagement',
    describeRoute({
      summary: 'Set if fediverse engagement appears in chat',
      operationId: 'SetFederationShowEngagement',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation engagement set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/showengagement',
    describeRoute({
      operationId: 'SetFederationShowEngagementOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/enablequotes',
    describeRoute({
      summary: 'Set if posts from this server can be quoted',
      operationId: 'SetFederationEnableQuotes',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation quotes set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/enablequotes',
    describeRoute({
      operationId: 'SetFederationEnableQuotesOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/hidefollowers',
    describeRoute({
      summary: 'Set if the public followers tab is hidden on the web UI',
      operationId: 'SetFederationHideFollowersTab',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation hide followers tab set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/hidefollowers',
    describeRoute({
      operationId: 'SetFederationHideFollowersTabOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/username',
    describeRoute({
      summary: 'Set local federated username',
      operationId: 'SetFederationUsername',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation username set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/username',
    describeRoute({
      operationId: 'SetFederationUsernameOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/livemessage',
    describeRoute({
      summary: 'Set federated go live message',
      operationId: 'SetFederationGoLiveMessage',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation username set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/livemessage',
    describeRoute({
      operationId: 'SetFederationGoLiveMessageOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/federation/blockdomains',
    describeRoute({
      summary: 'Set Federation blocked domains',
      operationId: 'SetFederationBlockDomains',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federation blocked domains set',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/federation/blockdomains',
    describeRoute({
      operationId: 'SetFederationBlockDomainsOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/federation/servers',
    describeRoute({
      summary: 'Get all federated servers (admin), including pending requests',
      operationId: 'GetAdminFederatedServers',
      tags: ['Internal', 'Admin', 'Federation'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description:
            'List of all federated servers, including those whose follow is still pending approval',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    servers: Schema.optionalKey(Schema.Array(FederatedServerSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/federation/servers',
    describeRoute({
      summary: 'Add a federated server to follow',
      operationId: 'AddFederatedServer',
      tags: ['Internal', 'Admin', 'Federation'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federated server added successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the federated Owncast server',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers',
    describeRoute({
      operationId: 'AddFederatedServerOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/federation/servers/:id',
    describeRoute({
      summary: 'Remove a federated server',
      operationId: 'RemoveFederatedServer',
      tags: ['Internal', 'Admin', 'Federation'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federated server removed successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        '404': { description: 'Federated server not found' },
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers/:id',
    describeRoute({
      operationId: 'RemoveFederatedServerOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      responses: { '204': _204Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/federation/servers/:id/reorder',
    describeRoute({
      summary: 'Move a federated server up or down in the priority order',
      operationId: 'ReorderFederatedServer',
      tags: ['Internal', 'Admin', 'Federation'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Federated server reordered successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.Literals(['up', 'down']).annotate({
            description: 'Move the server up (higher priority) or down (lower priority)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/servers/:id/reorder',
    describeRoute({
      operationId: 'ReorderFederatedServerOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      responses: { '204': _204Response },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/federation/feature-requests',
    describeRoute({
      summary: "Get pending requests from other servers to feature this server's stream",
      operationId: 'GetFeatureRequests',
      tags: ['Internal', 'Admin', 'Federation'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of pending feature requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ requests: Schema.optionalKey(Schema.Array(FollowerSchema)) }),
                ),
              ),
            },
          },
        },
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/notifications/discord',
    describeRoute({
      summary: 'Configure Discord notifications',
      operationId: 'SetDiscordNotificationConfiguration',
      tags: ['Internal', 'Admin', 'Notifications'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Discord notification configuration updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(DiscordNotificationConfigurationSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/notifications/discord',
    describeRoute({
      operationId: 'SetDiscordNotificationConfigurationOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/notifications/browser',
    describeRoute({
      summary: 'Configure Browser notifications',
      operationId: 'SetBrowserNotificationConfiguration',
      tags: ['Internal', 'Admin', 'Notifications'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Browser notification configuration updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(BrowserNotificationConfigurationSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/config/notifications/browser',
    describeRoute({
      operationId: 'SetBrowserNotificationConfigurationOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks',
    describeRoute({
      summary: 'Get all the webhooks',
      operationId: 'GetWebhooks',
      tags: ['Internal', 'Admin', 'Notifications'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'All webhooks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/webhooks',
    describeRoute({
      operationId: 'GetWebhooksOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/webhooks/delete',
    describeRoute({
      summary: 'Delete a single webhook',
      operationId: 'DeleteWebhook',
      tags: ['Internal', 'Admin', 'Notifications'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Webhook successfully deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/webhooks/delete',
    describeRoute({
      operationId: 'DeleteWebhookOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/webhooks/create',
    describeRoute({
      summary: 'Create a single webhook',
      operationId: 'CreateWebhook',
      tags: ['Internal', 'Admin', 'Notifications'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'The new webhook',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String),
          events: Schema.optionalKey(Schema.Array(WebhookEventTypeSchema)),
          secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/webhooks/create',
    describeRoute({
      operationId: 'CreateWebhookOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/accesstokens',
    describeRoute({
      summary: 'Get all access tokens',
      operationId: 'GetExternalAPIUsers',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'List of external API users',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExternalAPIUserSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/accesstokens',
    describeRoute({
      operationId: 'GetExternalAPIUsersOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/accesstokens/delete',
    describeRoute({
      summary: 'Delete a single external API user',
      operationId: 'DeleteExternalAPIUser',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'External API user successfully deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/accesstokens/delete',
    describeRoute({
      operationId: 'DeleteExternalAPIUserOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/accesstokens/create',
    describeRoute({
      summary: 'Create a single access token',
      operationId: 'CreateExternalAPIUser',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'The new external API user',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAPIUserSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/accesstokens/create',
    describeRoute({
      operationId: 'CreateExternalAPIUserOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/yp/reset',
    describeRoute({
      summary: 'Reset YP configuration',
      operationId: 'ResetYPRegistration',
      tags: ['Internal', 'Admin'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'YP Registration has been reset',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/yp/reset',
    describeRoute({
      operationId: 'ResetYPRegistrationOptions',
      tags: ['Objects', 'Internal', 'Admin'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/metrics/video',
    describeRoute({
      summary: 'Get video playback metrics',
      operationId: 'GetVideoPlaybackMetrics',
      tags: ['Internal', 'Admin', 'Video'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Video playback metrics',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    qualityVariantChanges: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    highestLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    medianLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    lowestLatency: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    medianSegmentDownloadDuration: Schema.optionalKey(
                      Schema.Array(TimestampedValueSchema),
                    ),
                    maximumSegmentDownloadDuration: Schema.optionalKey(
                      Schema.Array(TimestampedValueSchema),
                    ),
                    minimumSegmentDownloadDuration: Schema.optionalKey(
                      Schema.Array(TimestampedValueSchema),
                    ),
                    minPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    medianPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    maxPlayerBitrate: Schema.optionalKey(Schema.Array(TimestampedValueSchema)),
                    availableBitrates: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())),
                    ),
                    segmentLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    representation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/metrics/video',
    describeRoute({
      operationId: 'GetVideoPlaybackMetricsOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/prometheus',
    describeRoute({
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'GetPrometheusAPI',
      tags: ['Internal', 'Admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/prometheus',
    describeRoute({
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'PutPrometheusAPI',
      tags: ['Internal', 'Admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/prometheus',
    describeRoute({
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'PostPrometheusAPI',
      tags: ['Internal', 'Admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/prometheus',
    describeRoute({
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'DeletePrometheusAPI',
      tags: ['Internal', 'Admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/prometheus',
    describeRoute({
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'OptionsPrometheusAPI',
      tags: ['Internal', 'Admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/federation/send',
    describeRoute({
      summary: "Send a public message to the Fediverse from the server's user",
      operationId: 'SendFederatedMessage',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'Message sent',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/send',
    describeRoute({
      operationId: 'SendFederatedMessageOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/federation/actions',
    describeRoute({
      summary: 'Get a paginated list of federated activities',
      operationId: 'GetFederatedActions',
      tags: ['Internal', 'Admin', 'Social'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'A paginated list of federated activities',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedFederatedActivitySchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401BasicAuthResponse,
        default: DefaultResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'The number of items to skip before starting to collect the result set',
              }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ description: 'The numbers of items to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/admin/federation/actions',
    describeRoute({
      operationId: 'GetFederatedActionsOptions',
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
