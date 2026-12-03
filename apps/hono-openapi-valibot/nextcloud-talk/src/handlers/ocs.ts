import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BanSchema,
  BotSchema,
  BotFeaturesSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollSchema,
  PollDraftSchema,
  ReactionSchema,
  RoomSchema,
  RoomWithInvalidInvitationsSchema,
  ScheduledMessageSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadInfoSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    describeRoute({
      operationId: 'avatar-get-avatar',
      summary: 'Get the avatar of a room',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        darkTheme: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    describeRoute({
      operationId: 'avatar-upload-avatar',
      summary: 'Upload an avatar for a room',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar uploaded successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Avatar invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    describeRoute({
      operationId: 'avatar-delete-avatar',
      summary: 'Delete the avatar of a room',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/emoji',
    describeRoute({
      operationId: 'avatar-emoji-avatar',
      summary: 'Set an emoji as avatar',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Setting emoji avatar is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        emoji: v.pipe(v.string(), v.description('Emoji')),
        color: v.optional(v.pipe(v.nullable(v.string()), v.description('Color of the emoji'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/dark',
    describeRoute({
      operationId: 'avatar-get-avatar-dark',
      summary: 'Get the dark mode avatar of a room',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/matrix-avatar/:size',
    describeRoute({
      operationId: 'avatar-get-matrix-user-avatar',
      summary:
        'Get the avatar of a Matrix user in a Matrix conversation, loaded with the Matrix account of the current user',
      tags: ['avatar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User avatar returned, or a placeholder when it is not available',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        mxid: v.string(),
        darkTheme: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    describeRoute({
      operationId: 'ban-list-bans',
      summary: 'List the bans of a conversation',
      description: 'Required capability: `ban-v1`',
      tags: ['ban'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List all bans',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BanSchema) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    describeRoute({
      operationId: 'ban-ban-actor',
      summary: 'Ban an actor or IP address',
      description: 'Required capability: `ban-v1`',
      tags: ['ban'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Ban successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BanSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Actor information is invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'bannedActor',
                        'internalNote',
                        'moderator',
                        'self',
                        'room',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        actorType: v.pipe(
          v.picklist(['users', 'guests', 'emails', 'ip']),
          v.description('Type of actor to ban, or `ip` when banning a clients remote address'),
        ),
        actorId: v.pipe(
          v.string(),
          v.description('Actor ID or the IP address or range in case of type `ip`'),
        ),
        internalNote: v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional internal note (max. 4000 characters)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token/:banId',
    describeRoute({
      operationId: 'ban-unban-actor',
      summary: 'Unban an actor or IP address',
      description: 'Required capability: `ban-v1`',
      tags: ['ban'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Unban successfully or not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        banId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token',
    describeRoute({
      operationId: 'bot-list-bots',
      summary: 'List bots',
      tags: ['bot'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bot list returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    describeRoute({
      operationId: 'bot-enable-bot',
      summary: 'Enables a bot',
      tags: ['bot'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bot already enabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }),
              ),
            },
          },
        },
        '201': {
          description: 'Bot enabled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Enabling bot errored, e.g. when the conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        botId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    describeRoute({
      operationId: 'bot-disable-bot',
      summary: 'Disables a bot',
      tags: ['bot'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bot disabled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Disabling bot errored',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        botId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    describeRoute({
      operationId: 'breakout_room-configure-breakout-rooms',
      summary: 'Configure the breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout rooms configured successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'Configuring breakout rooms errored, e.g. when the conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        mode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n)]),
          ),
          v.description('Mode of the breakout rooms'),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(20n),
          ),
          v.description(
            'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
          ),
        ),
        attendeeMap: v.pipe(
          v.optional(v.string(), '[]'),
          v.description('Mapping of the attendees to breakout rooms'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    describeRoute({
      operationId: 'breakout_room-remove-breakout-rooms',
      summary: 'Remove the breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout rooms removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/broadcast',
    describeRoute({
      operationId: 'breakout_room-broadcast-chat-message',
      summary: 'Broadcast a chat message to all breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Chat message broadcasted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Broadcasting chat message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '413': {
          description: 'Chat message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ message: v.pipe(v.string(), v.description('Message to broadcast')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/attendees',
    describeRoute({
      operationId: 'breakout_room-apply-attendee-map',
      summary: 'Apply an attendee map to the breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Attendee map applied successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Applying attendee map is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        attendeeMap: v.pipe(
          v.string(),
          v.description(
            'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    describeRoute({
      operationId: 'breakout_room-request-assistance',
      summary: 'Request assistance',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Assistance requested successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Requesting assistance is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    describeRoute({
      operationId: 'breakout_room-reset-request-for-assistance',
      summary: 'Reset the request for assistance',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Request for assistance reset successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Resetting the request for assistance is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    describeRoute({
      operationId: 'breakout_room-start-breakout-rooms',
      summary: 'Start the breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout rooms started successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Starting breakout rooms is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    describeRoute({
      operationId: 'breakout_room-stop-breakout-rooms',
      summary: 'Stop the breakout rooms',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout rooms stopped successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Stopping breakout rooms is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/switch',
    describeRoute({
      operationId: 'breakout_room-switch-breakout-room',
      summary: 'Switch to another breakout room',
      tags: ['breakout_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Switched to breakout room successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Switching to breakout room is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ target: v.pipe(v.string(), v.description('Target breakout room')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/dashboard/events',
    describeRoute({
      operationId: 'calendar_integration-get-dashboard-events',
      summary:
        'Get up to 10 rooms that have events in the next 7 days sorted by their start timestamp ascending',
      description: 'Required capability: `dashboard-event-rooms`',
      tags: ['calendar_integration'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'A list of dashboard entries or an empty array',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mutual-events',
    describeRoute({
      operationId: 'calendar_integration-get-mutual-events',
      summary: 'Get up to 3 events in the next 7 days sorted by their start timestamp ascending',
      description: 'Required capability: `mutual-calendar-events`',
      tags: ['calendar_integration'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'A list of dashboard entries or an empty array',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Room is not a 1 to 1 room, room is invalid, or user is not participant',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    describeRoute({
      operationId: 'call-get-peers-for-call',
      summary: 'Get the peers for a call',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of peers in the call returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CallPeerSchema) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    describeRoute({
      operationId: 'call-update-call-flags',
      summary: 'Update the in-call flags',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'In-call flags updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating in-call flags is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Call session not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        flags: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(15n),
          ),
          v.description('New flags'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    describeRoute({
      operationId: 'call-join-call',
      summary: 'Join a call',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call joined successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'No recording consent was given',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Host server of the federated conversation does not allow joining the call',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Call not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        flags: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
                v.maxValue(15n),
              ),
            ),
            null,
          ),
          v.description('In-Call flags'),
        ),
        silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
        recordingConsent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
          ),
        ),
        silentFor: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Send no call notification for previous participants'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    describeRoute({
      operationId: 'call-leave-call',
      summary: 'Leave a call',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call left successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Call session not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/download',
    describeRoute({
      operationId: 'call-download-participants-for-call',
      summary: 'Download the list of current call participants',
      description: 'Required capability: `download-call-participants`',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of participants in the call downloaded in the requested format',
          content: { 'text/csv': { schema: resolver(v.file()) } },
        },
        '400': { description: 'No call in progress' },
        '403': {
          description:
            'Downloading the participants list is not allowed (e.g. classified conversation)',
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator('query', v.object({ format: v.optional(v.literal('csv'), 'csv') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    describeRoute({
      operationId: 'call-update-federated-call-flags',
      summary:
        'Update the in-call flags on the host server using the session id of the federated user',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'In-call flags updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating in-call flags is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Call session not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        sessionId: v.pipe(
          v.string(),
          v.description('Federated session id to update the flags with'),
        ),
        flags: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(15n),
          ),
          v.description('New flags'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    describeRoute({
      operationId: 'call-join-federated-call',
      summary: 'Join call on the host server using the session id of the federated user',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call joined successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Conditions to join not met',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Call not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        sessionId: v.pipe(v.string(), v.description('Federated session id to join with')),
        flags: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
                v.maxValue(15n),
              ),
            ),
            null,
          ),
          v.description('In-Call flags'),
        ),
        silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
        recordingConsent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Agreement to be recorded'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    describeRoute({
      operationId: 'call-leave-federated-call',
      summary: 'Leave a call on the host server using the session id of the federated user',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call left successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Call session not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator('query', v.object({ sessionId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/ring/:attendeeId',
    describeRoute({
      operationId: 'call-ring-attendee',
      summary: 'Ring an attendee',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Attendee rang successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Ringing attendee is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Attendee could not be found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/dialout/:attendeeId',
    describeRoute({
      operationId: 'call-sip-dial-out',
      summary: 'Call a SIP dial-out attendee',
      tags: ['call'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Dial-out initiated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'SIP dial-out not possible, e.g. when the conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Participant could not be found or is a wrong type',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-out is not configured on the server',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.string(), message: v.optional(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/notification-state',
    describeRoute({
      operationId: 'call_notification-state',
      summary: 'Check the expected state of a call notification',
      description: 'Required capability: `call-notification-state-api`',
      tags: ['call'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Notification should be kept alive',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '201': {
          description: 'Dismiss call notification and show "Missed call"-notification instead',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Not logged in, try again with auth data sent',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Dismiss call notification',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    describeRoute({
      operationId: 'chat-receive-messages',
      summary: 'Receives chat messages from the given room',
      description:
        '- Receiving the history ($lookIntoFuture=0): The next $limit messages after $lastKnownMessageId will be returned. The new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\n- Looking into the future ($lookIntoFuture=1): If there are currently no messages the response will not be sent immediately. Instead, HTTP connection will be kept open waiting for new messages to arrive and, when they do, then the response will be sent. The connection will not be kept open indefinitely, though; the number of seconds to wait for new messages to arrive can be set using the timeout parameter; the default timeout is 30 seconds, maximum timeout is 60 seconds. If the timeout ends a successful but empty response will be sent. If messages have been returned (status=200) the new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\nThe limit specifies the maximum number of messages that will be returned, although the actual number of returned messages could be lower if some messages are not visible to the participant. Note that if none of the messages are visible to the participant the returned number of messages will be 0, yet the status will still be 200. Also note that `X-Chat-Last-Given` may reference a message not visible and thus not returned, but it should be used nevertheless as the $lastKnownMessageId for the follow-up query.',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Messages returned',
          headers: {
            'X-Chat-Last-Common-Read': { schema: { type: 'string' } },
            'X-Chat-Last-Given': { schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '304': { description: 'No messages' },
        '404': {
          description: 'Thread not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('thread') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        lookIntoFuture: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(0n), v.literal(1n)]),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(200n),
          ),
          '100',
        ),
        lastKnownMessageId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        lastCommonReadId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(30n),
          ),
          '30',
        ),
        setReadMarker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          '1',
        ),
        includeLastKnown: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          '0',
        ),
        noStatusUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          '0',
        ),
        markNotificationsAsRead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          '1',
        ),
        threadId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    describeRoute({
      operationId: 'chat-send-message',
      summary: 'Sends a new chat message to the given room',
      description:
        'The author and timestamp are automatically set to the current user/guest and time.',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Message sent successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.nullable(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Sending message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'When trying to cross reference wrongly on a reply-private, or the Matrix account of the user can not send to the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Actor not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Mention rate limit exceeded (guests only)',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the message or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('the message to send')),
        actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('for guests')),
        referenceId: v.pipe(
          v.optional(v.string(), ''),
          v.description('for the message to be able to later identify it again'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Parent id which this message is a reply to'),
        ),
        replyToToken: v.pipe(
          v.optional(v.string(), ''),
          v.description('Parent token to which reply is initiated'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the chat message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    describeRoute({
      operationId: 'chat-clear-history',
      summary: 'Clear the chat history',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'History cleared successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
              ),
            },
          },
        },
        '202': {
          description:
            'History cleared successfully, but Federation or Matterbridge is configured, so the information can be replicated elsewhere',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to clear history',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    describeRoute({
      operationId: 'chat-get-scheduled-messages',
      summary: 'Get all scheduled messages of a given room and participant',
      description:
        'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'All scheduled messages for this room and participant',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ScheduledMessageSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Actor not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('actor') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    describeRoute({
      operationId: 'chat-schedule-message',
      summary: 'Schedules the sending of a new chat message to the given room',
      description:
        'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Message scheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling the message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['message', 'reply-to', 'send-at']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'When trying to cross reference wrongly on a reply-private',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('reply-to') }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Actor not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('actor') }),
                  }),
                }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('message') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The message to send')),
        sendAt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('When to send the scheduled message'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Parent id which this scheduled message is a reply to'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If sent silent the scheduled message will not create any notifications when sent',
          ),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id without quoting a specific message (requires `threads` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    describeRoute({
      operationId: 'chat-edit-scheduled-message',
      summary: 'Update a scheduled message',
      description: 'Required capability: `scheduled-messages`',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '202': {
          description: 'Message updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Editing scheduled message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['message', 'send-at', 'thread-title']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Actor not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['actor', 'message']) }),
                  }),
                }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('message') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The scheduled message to send')),
        sendAt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('When to send the scheduled message'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the scheduled message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description('The thread title if scheduled message is creating a thread'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    describeRoute({
      operationId: 'chat-delete-schedule-message',
      summary: 'Delete a scheduled message',
      description: 'Required capability: `scheduled-messages`',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message deleted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['actor', 'message']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    describeRoute({
      operationId: 'chat-get-objects-shared-in-room',
      summary: 'Get objects that are shared in the room',
      description:
        'Federated conversations are supported with the `federated-shared-items` capability',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of shared objects messages returned',
          headers: { 'X-Chat-Last-Given': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), ChatMessageSchema),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        objectType: v.string(),
        lastKnownMessageId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(200n),
          ),
          '100',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    describeRoute({
      operationId: 'chat-share-object-to-chat',
      summary: 'Sends a rich-object to the given room',
      description:
        'The author and timestamp are automatically set to the current user/guest and time.',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Object shared successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.nullable(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Sharing object is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Actor not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        objectType: v.pipe(v.string(), v.description('Type of the object')),
        objectId: v.pipe(v.string(), v.description('ID of the object')),
        metaData: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
          ),
        ),
        actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('Guest name')),
        referenceId: v.pipe(v.optional(v.string(), ''), v.description('Reference ID')),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/summarize',
    describeRoute({
      operationId: 'chat-summarize-chat',
      summary: 'Summarize the next bunch of chat messages from a given offset',
      description: 'Required capability: `chat-summary-api`',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description:
            'Summary was scheduled, use the returned taskId to get the status information and output from the TaskProcessing API: [OCS TaskProcessing API](https://docs.nextcloud.com/server/latest/developer_manual/client_apis/OCS/ocs-taskprocessing-api.html#fetch-a-task-by-id). If the response data contains nextOffset, not all messages could be handled in a single request. After receiving the response a second summary should be requested with the provided nextOffset.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      taskId: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      nextOffset: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '204': { description: 'No messages found to summarize' },
        '400': {
          description: 'The conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['ai-no-provider', 'ai-error', 'classified']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fromMessageId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Offset from where on the summary should be generated'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/context',
    describeRoute({
      operationId: 'chat-get-message-context',
      summary: 'Get the context of a message',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message context returned',
          headers: {
            'X-Chat-Last-Common-Read': { schema: { type: 'string' } },
            'X-Chat-Last-Given': { schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '304': { description: 'No messages' },
        '404': {
          description: 'Thread not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('thread') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
        threadId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    describeRoute({
      operationId: 'chat-edit-message',
      summary: 'Edit a chat message',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message edited successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
                }),
              ),
            },
          },
        },
        '202': {
          description:
            'Message edited successfully, but a bot or Matterbridge is configured, so the information can be replicated to other services',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'Editing message is not possible, e.g. when the new message is empty or the message is too old',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to edit message',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '405': {
          description: 'Editing this message type is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the edit or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ message: v.pipe(v.string(), v.description('the message to send')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    describeRoute({
      operationId: 'chat-delete-message',
      summary: 'Delete a chat message',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message deleted successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
                }),
              ),
            },
          },
        },
        '202': {
          description:
            'Message deleted successfully, but a bot or Matterbridge is configured, so the information can be replicated elsewhere',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Deleting message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to delete message',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '405': {
          description: 'Deleting this message type is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the deletion or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    describeRoute({
      operationId: 'chat-get-reminder',
      summary: 'Get the reminder for a chat message',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No reminder found or message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.string() })),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    describeRoute({
      operationId: 'chat-set-reminder',
      summary: 'Set a reminder for a chat message',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Reminder created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.string() })),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the reminder'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    describeRoute({
      operationId: 'chat-delete-reminder',
      summary: 'Delete a chat reminder',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.string() })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.string() })),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/upcoming-reminders',
    describeRoute({
      operationId: 'chat-get-upcoming-reminders',
      summary: 'Get all upcoming reminders',
      description: 'Required capability: `upcoming-reminders`',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminders returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatReminderUpcomingSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    describeRoute({
      operationId: 'chat-set-read-marker',
      summary: 'Set the read marker to a specific message',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Read marker set successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        lastReadMessage: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-2n),
              ),
            ),
            null,
          ),
          v.description(
            'ID if the last read message (Optional only with `chat-read-last` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    describeRoute({
      operationId: 'chat-mark-unread',
      summary: 'Mark a chat as unread',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Read marker set successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share/overview',
    describeRoute({
      operationId: 'chat-get-objects-shared-in-room-overview',
      summary: 'Get objects that are shared in the room overview',
      description:
        'Federated conversations are supported with the `federated-shared-items` capability',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of shared objects messages of each type returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(ChatMessageSchema)),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(20n),
          ),
          '7',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    describeRoute({
      operationId: 'chat-pin-message',
      summary: 'Pin a message in a chat as a moderator',
      description: 'Required capability: `pinned-messages`',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message was pinned successfully',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.nullable(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Message could not be pinned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['message', 'until', 'status']) }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['message', 'until', 'status']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        pinUntil: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Unix timestamp when to unpin the message'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    describeRoute({
      operationId: 'chat-unpin-message',
      summary: 'Unpin a message in a chat as a moderator',
      description: 'Required capability: `pinned-messages`',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message is not pinned now',
          headers: { 'X-Chat-Last-Common-Read': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.nullable(ChatMessageWithParentSchema),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Federation request answered with an unknown status code',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('status') }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('message') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin/self',
    describeRoute({
      operationId: 'chat-hide-pinned-message',
      summary: 'Hide a message in a chat as a user',
      description: 'Required capability: `pinned-messages`',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Pinned message is now hidden',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Message was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/mentions',
    describeRoute({
      operationId: 'chat-mentions',
      summary: 'Search for mentions',
      tags: ['chat'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of mention suggestions returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(ChatMentionSuggestionSchema),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        search: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '20',
        ),
        includeStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment/folder',
    describeRoute({
      operationId: 'chat-probe-attachment-folder',
      summary: 'Prepare the conversation attachment folder and probe filename conflicts',
      description:
        "Creates the caller's conversation subfolder (and the room share) if not yet present, then creates or returns a Draft folder for staging uploads. Simulates the rename-on-conflict logic for each requested filename without requiring the files to already exist.\nThe returned `folder` is the Draft path — a staging area that is NOT shared with the room, so other participants cannot see in-progress uploads or files from aborted messages. Files are moved into the shared subfolder atomically when the attachment endpoint is called.\nRecommended client flow: 1. Call this endpoint to obtain the Draft folder path and predicted final names. 2. Display the predicted names as accessibility placeholders immediately. 3. Upload each file to a random temporary name (e.g. a UUID) inside the returned Draft folder — do NOT upload to the predicted final name. 4. Call the attachment endpoint with the temp path as `filePath` and the original desired name as `fileName`. The server moves the file from Draft into the shared subfolder, resolves any conflicts, and posts the message.",
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Draft folder path and rename map returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      folder: v.string(),
                      renames: v.array(v.record(v.string(), v.string())),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: 'Could not prepare the conversation folder',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '501': {
          description: 'Conversation subfolders feature is disabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '507': {
          description: 'User storage quota exceeded',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fileNames: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Desired filenames to probe'),
        ),
        allowUpdate: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow recipients to modify shared files'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment',
    describeRoute({
      operationId: 'chat-post-attachment-to-room',
      summary: 'Post a file from the conversation Draft folder as a chat message',
      description:
        'The file must be inside the Draft folder returned by the probe endpoint. This endpoint moves the file from Draft into the shared conversation subfolder (resolving any name conflicts), creates the chat message, and returns the actual final filename. The subfolder is shared with the room via a folder-level TYPE_ROOM share — no per-file share is created, keeping the Share Overview clean.',
      tags: ['chat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File moved from Draft and posted as chat message',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ renames: v.array(v.record(v.string(), v.string())) }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Path does not point to a file',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '422': {
          description: 'File is not inside the conversation Draft folder for this room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Could not prepare the conversation folder',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '501': {
          description: 'Conversation subfolders feature is disabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '507': {
          description: 'User storage quota exceeded',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        filePath: v.pipe(
          v.string(),
          v.description(
            'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
          ),
        ),
        referenceId: v.pipe(
          v.string(),
          v.description('Client-generated reference ID for the message'),
        ),
        talkMetaData: v.pipe(
          v.optional(v.string(), ''),
          v.description('JSON-encoded metadata (caption, messageType, silent, …)'),
        ),
        fileName: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
          ),
        ),
        allowUpdate: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow recipients to modify shared files'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    describeRoute({
      operationId: 'conversation_tag-get-tags',
      summary: 'Get all conversation tags for the current user',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tags returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    describeRoute({
      operationId: 'conversation_tag-create-tag',
      summary: 'Create a new conversation tag',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Tag created',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid or duplicate name, or the user has reached the tag limit',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['name', 'limit']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ name: v.pipe(v.string(), v.description('Name of the tag')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    describeRoute({
      operationId: 'conversation_tag-update-tag',
      summary: 'Update a conversation tag',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tag updated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid or duplicate name, or the tag is a built-in and cannot be renamed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['name', 'type']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('New name for the tag')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    describeRoute({
      operationId: 'conversation_tag-delete-tag',
      summary: 'Delete a conversation tag',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tag deleted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The tag is a built-in and cannot be deleted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('type') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/reorder',
    describeRoute({
      operationId: 'conversation_tag-reorder-tags',
      summary: 'Reorder conversation tags',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tags reordered',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        orderedIds: v.pipe(v.array(v.string()), v.description('Ordered list of tag IDs')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId/collapsed',
    describeRoute({
      operationId: 'conversation_tag-update-tag-collapsed',
      summary: 'Set the collapsed state of a conversation tag',
      description: 'Required capability: `conversation-tags`',
      tags: ['conversation_tag'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collapsed state updated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        collapsed: v.pipe(v.boolean(), v.description('Whether the tag should be collapsed')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/file/:fileId',
    describeRoute({
      operationId: 'files_integration-get-room-by-file-id',
      summary: 'Get the token of the room associated to the given file id',
      description:
        'This is the counterpart of self::getRoomByShareToken() for file ids instead of share tokens, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the given file id a new room is created; the new room is a public room associated with a "file" object with the given file id. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be shared and the user must be the owner of a public share of the file (like a link share, for example) or have direct access to that file; an error is returned otherwise. A user has direct access to a file if they have access to it (or to an ancestor) through a user, group, circle or room share (but not through a link share, for example), or if they are the owner of such a file.',
      tags: ['files_integration'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room token returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Rooms not allowed for shares',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        fileId: v.pipe(v.string(), v.regex(/^.+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshare/:shareToken',
    describeRoute({
      operationId: 'files_integration-get-room-by-share-token',
      summary: 'Returns the token of the room associated to the file of the given share token',
      description:
        'This is the counterpart of self::getRoomByFileId() for share tokens instead of file ids, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the file id of the given share token a new room is created; the new room is a public room associated with a "file" object with the file id of the given share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be publicly shared (like a link share, for example); an error is returned otherwise.\nBesides the token of the room this also returns the current user ID and display name, if any; this is needed by the Talk sidebar to know the actual current user, as the public share page uses the incognito mode and thus logged-in users as seen as guests.',
      tags: ['files_integration'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room token and user info returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      token: v.string(),
                      userId: v.string(),
                      userDisplayName: v.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Rooms not allowed for shares',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        shareToken: v.pipe(v.string(), v.regex(/^.+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/guest/:token/name',
    describeRoute({
      operationId: 'guest-set-display-name',
      summary: 'Set the display name as a guest',
      tags: ['guest'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Display name updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '403': {
          description: 'Not a guest',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Not a participant',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ displayName: v.pipe(v.string(), v.description('New display name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    describeRoute({
      operationId: 'live_transcription-enable',
      summary: 'Enable the live transcription',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Live transcription enabled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['app', 'classified', 'in-call']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    describeRoute({
      operationId: 'live_transcription-disable',
      summary: 'Disable the live transcription',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Live transcription stopped successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The participant is not in the call',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['app', 'in-call']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/languages',
    describeRoute({
      operationId: 'live_transcription-get-available-languages',
      summary: 'Get available languages for live transcriptions',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Available languages got successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), LiveTranscriptionLanguageSchema),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'The external app in Config::LIVE_TRANSCRIPTION_APP_ID for live transcription is not available',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('app') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/translation-languages',
    describeRoute({
      operationId: 'live_transcription-get-available-translation-languages',
      summary: 'Get available languages for live translations',
      description:
        'The returned array provides a list of origin languages ("originLanguages") and a list of target languages ("targetLanguages"). Any origin language can be translated to any target language.\nThe origin language list can contain "detect_language" as a special value indicating auto-detection support.\nor translations are not supported.',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Available languages got successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      originLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
                      targetLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
                      defaultTargetLanguageId: v.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'The external app in Config::LIVE_TRANSCRIPTION_APP_ID for live transcription is not available',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['app', 'translations']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/language',
    describeRoute({
      operationId: 'live_transcription-set-language',
      summary: 'Set language for live transcriptions',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Language set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['app', 'classified']) }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Participant is not a moderator',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('app') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ languageId: v.pipe(v.string(), v.description('the ID of the language to set')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/target-language',
    describeRoute({
      operationId: 'live_transcription-set-target-language',
      summary: 'Set target language for live translations',
      description:
        'Each participant can set the language in which they want to receive the translations.\nSetting the target language is possible only during a call and immediately enables the translations. Translations can be disabled by sending a null value as the language id.\ntranslations are not supported.',
      tags: ['live_transcription'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Target language set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['app', 'classified', 'translations', 'in-call']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        targetLanguageId: v.pipe(v.string(), v.description('the ID of the language to set')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    describeRoute({
      operationId: 'matrix_account-get-account',
      summary: 'Get the linked Matrix account and the homeservers an account can be linked on',
      description:
        'The access token of the linked account is checked with the homeserver, the result is reused for 5 minutes.\nThe login types of the homeservers are reused for an hour.',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Account information returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      canLink: v.boolean(),
                      account: v.nullable(MatrixAccountSchema),
                      connected: v.boolean(),
                      homeservers: v.array(MatrixLinkHomeserverSchema),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    describeRoute({
      operationId: 'matrix_account-relogin-account',
      summary: 'Log in again after the homeserver rejected the access token',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Logged in again',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'Homeserver is not available anymore, the login belongs to another Matrix user or was rejected by the homeserver',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Wrong credentials',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'User is not allowed to link an account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'No linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'Homeserver unreachable',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ password: v.pipe(v.string(), v.description('Matrix password')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    describeRoute({
      operationId: 'matrix_account-link-account',
      summary: 'Link a Matrix account with a password login, the password is not stored',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Account linked',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid homeserver or user, account already linked or login rejected by the homeserver',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Wrong credentials',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'User is not allowed to link an account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'Homeserver unreachable',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        homeserverId: v.pipe(v.string(), v.description('Id of the homeserver')),
        user: v.pipe(v.string(), v.description('Matrix localpart or full user id')),
        password: v.pipe(v.string(), v.description('Matrix password')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    describeRoute({
      operationId: 'matrix_account-unlink-account',
      summary: 'Unlink the Matrix account and log Talk out on the homeserver',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Account unlinked',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('account') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/check',
    describeRoute({
      operationId: 'matrix_account-check-connection',
      summary: 'Check the connection to the homeserver again',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Connection checked',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ account: MatrixAccountSchema, connected: v.boolean() }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('account') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    describeRoute({
      operationId: 'matrix_account-get-verification',
      summary:
        'Get the state of the verification, after checking the homeserver for answers of the other device',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Verification returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No active linked account or no verification',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'verification']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    describeRoute({
      operationId: 'matrix_account-confirm-verification',
      summary: 'Confirm that the emoji match the ones of the other device',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Verification confirmed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'There is nothing to confirm',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'state', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No active linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'state', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The homeserver could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'state', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    describeRoute({
      operationId: 'matrix_account-start-verification',
      summary: 'Verify the device of Talk with another device of the user',
      description:
        'The other devices are asked to verify, the user accepts on one of them and compares the emoji. That device then cross-signs the device of Talk, so clients share the keys of encrypted rooms with it.',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Verification requested',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'Encryption is not available on the server or the device of Talk could not publish its keys',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'keys', 'matrix', 'unavailable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No active linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'keys', 'matrix', 'unavailable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The homeserver could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'keys', 'matrix', 'unavailable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    describeRoute({
      operationId: 'matrix_account-cancel-verification',
      summary: 'Cancel the verification, for example because the emoji do not match',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Verification cancelled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No active linked account',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The homeserver could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/backup',
    describeRoute({
      operationId: 'matrix_account-restore-backup',
      summary: 'Restore the keys of encrypted messages from the key backup of the Matrix account',
      description:
        'The recovery key (security key) unlocks the key backup. The key of the backup is kept, so keys that are missing later are looked up in it.',
      tags: ['matrix_account'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Keys restored',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      restored: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Encryption is not available on the server or the recovery key is wrong',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'backup',
                        'matrix',
                        'recovery-key',
                        'unavailable',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No active linked account or no key backup',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'backup',
                        'matrix',
                        'recovery-key',
                        'unavailable',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The homeserver could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'backup',
                        'matrix',
                        'recovery-key',
                        'unavailable',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        recoveryKey: v.pipe(v.string(), v.description('Recovery key as shown by Matrix clients')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/rooms',
    describeRoute({
      operationId: 'matrix_room-search-rooms',
      summary: 'Search the public room directory of the homeserver of the linked Matrix account',
      description: 'Spaces are left out, as they are not mirrored as conversations.',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description:
            'Rooms of the directory, `nextBatch` is null on the last page. `total` is the estimate of the homeserver for its whole directory, which does not take the search term into account, or null when it has none',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      rooms: v.array(MatrixDirectoryRoomSchema),
                      nextBatch: v.nullable(v.string()),
                      total: v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Matrix account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'The Matrix homeserver rate limited the search',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver could not be reached or rejected the search',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'query',
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '20',
        ),
        since: v.optional(v.string(), ''),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/users',
    describeRoute({
      operationId: 'matrix_room-search-users',
      summary: 'Search users in the user directory of the homeserver of the linked Matrix account',
      description:
        'The homeserver decides which users it finds, e.g. Synapse only finds users who share a room with the searching user or are in a public room unless `user_directory.search_all_users` is enabled.',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users found, `limited` is true when the homeserver has more results',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      users: v.array(MatrixDirectoryUserSchema),
                      limited: v.boolean(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Matrix account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'The Matrix homeserver rate limited the search',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver could not be reached or rejected the search',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'ratelimited', 'unreachable']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'query',
      v.object({
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    describeRoute({
      operationId: 'matrix_room-accept-invite',
      summary: 'Accept an invite to a Matrix room',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description:
            'Invite accepted, the token is null when the conversation is still created by another sync',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ token: v.nullable(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Invite or Matrix account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invitation', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected joining the room or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invitation', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    describeRoute({
      operationId: 'matrix_room-decline-invite',
      summary: 'Decline an invite to a Matrix room',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invite declined',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Invite or Matrix account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invitation', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected declining or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invitation', 'matrix']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room',
    describeRoute({
      operationId: 'matrix_room-create-room',
      summary: 'Create a Matrix room or a direct chat with a Matrix user',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description:
            'Room created, the token is null when the conversation is still created by another sync',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ token: v.nullable(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Name or invited users are invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invite', 'matrix', 'name']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Matrix account not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invite', 'matrix', 'name']) }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the room or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['account', 'invite', 'matrix', 'name']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the room, ignored for direct chats'),
        ),
        topic: v.pipe(v.optional(v.string(), ''), v.description('Topic of the room')),
        invites: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Matrix user ids to invite'),
        ),
        direct: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Create a direct chat with the only invited user'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room/join',
    describeRoute({
      operationId: 'matrix_room-join-room',
      summary: 'Join a Matrix room by its address',
      tags: ['matrix_room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description:
            'Room joined, the token is null when the conversation is still created by another sync',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ token: v.nullable(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The reference is not a Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'reference', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Matrix account not found, or the room does not exist or can not be joined',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'reference', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['account', 'matrix', 'reference', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        reference: v.pipe(
          v.string(),
          v.description('Room alias like `#room:example.org`, room id or a matrix.to link'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    describeRoute({
      operationId: 'matterbridge-get-bridge-of-room',
      summary: 'Get bridge information of one room',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Return list of configured bridges',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    describeRoute({
      operationId: 'matterbridge-edit-bridge-of-room',
      summary: 'Edit bridge information of one room',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bridge edited successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '406': {
          description: 'Editing bridge is not possible, e.g. when the conversation is classified',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        enabled: v.pipe(v.boolean(), v.description('If the bridge should be enabled')),
        parts: v.pipe(v.optional(MatterbridgeConfigFieldsSchema, []), v.description('New parts')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    describeRoute({
      operationId: 'matterbridge-delete-bridge-of-room',
      summary: 'Delete bridge of one room',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bridge deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '406': {
          description: 'Deleting bridge is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token/process',
    describeRoute({
      operationId: 'matterbridge-get-bridge-process-state',
      summary: 'Get bridge process information',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Return list of running processes',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token',
    describeRoute({
      operationId: 'poll-create-poll',
      summary: 'Create a poll',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Draft created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
              ),
            },
          },
        },
        '201': {
          description: 'Poll created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Creating poll is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        question: v.pipe(v.string(), v.description('Question of the poll')),
        options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
        resultMode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('Mode how the results will be shown'),
        ),
        maxVotes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of maximum votes per voter'),
        ),
        draft: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this poll should be posted into (also requires `threads` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/draft/:pollId',
    describeRoute({
      operationId: 'poll-update-draft-poll',
      summary: 'Modify a draft poll',
      description: 'Required capability: `edit-draft-poll`',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Draft modified successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Modifying poll is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'No permission to modify this poll',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'No draft poll exists',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        question: v.pipe(v.string(), v.description('Question of the poll')),
        options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
        resultMode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('Mode how the results will be shown'),
        ),
        maxVotes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of maximum votes per voter'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/drafts',
    describeRoute({
      operationId: 'poll-get-all-draft-polls',
      summary: 'Get all drafted polls',
      description: 'Required capability: `talk-polls-drafts`',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Poll returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(PollDraftSchema) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'User is not a moderator',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Poll not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    describeRoute({
      operationId: 'poll-show-poll',
      summary: 'Get a poll',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Poll returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Poll not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    describeRoute({
      operationId: 'poll-vote-poll',
      summary: 'Vote on a poll',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Voted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Voting is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Poll not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        optionIds: v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description('IDs of the selected options'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    describeRoute({
      operationId: 'poll-close-poll',
      summary: 'Close a poll',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Poll closed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }),
              ),
            },
          },
        },
        '202': {
          description: 'Poll draft was deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Poll already closed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to close poll',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Poll not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['draft', 'options', 'poll', 'question', 'room']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId/export/:format',
    describeRoute({
      operationId: 'poll-export-poll',
      summary: 'Export poll results as a spreadsheet',
      tags: ['poll'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Poll exported successfully',
          content: {
            'application/vnd.oasis.opendocument.spreadsheet': { schema: resolver(v.file()) },
            'text/csv': { schema: resolver(v.file()) },
          },
        },
        '400': {
          description: 'Poll is not closed yet',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to export poll',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Poll not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        format: v.picklist(['ods', 'csv']),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/presets/room',
    describeRoute({
      operationId: 'preset-get-presets',
      summary: 'Get the list of available presets',
      description:
        'Required capability: `conversation-presets`\nPresets come with 2 special presets: `forced` and `default`: - The default contains the before "presets" state by default, but administration can set different default values, which will then be preselected, but can still be changed by users. - If a parameter is listed in forced, the value will always be used, independent of the user selection or the value from the preset. So order of applying is: "default" preset > selected preset > user selection > "forced" preset',
      tags: ['preset'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully got presets',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationPresetSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshareauth',
    describeRoute({
      operationId: 'public_share_auth-create-room',
      summary: 'Creates a new room for video verification (requesting the password of a share)',
      description:
        'The new room is a public room associated with a "share:password" object with the ID of the share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms always created by a guest or user on behalf of a registered user, the sharer, who will be the owner of the room.\nThe share must have "send password by Talk" enabled; an error is returned otherwise.',
      tags: ['files_integration'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Room created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      token: v.string(),
                      name: v.string(),
                      displayName: v.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ shareToken: v.pipe(v.string(), v.description('Token of the file share')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    describeRoute({
      operationId: 'reaction-get-reactions',
      summary: 'Get a list of reactions for a message',
      tags: ['reaction'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reactions returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(ReactionSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message or reaction not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ reaction: v.nullable(v.string()) }))),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    describeRoute({
      operationId: 'reaction-react',
      summary: 'Add a reaction to a message',
      tags: ['reaction'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reaction already existed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(ReactionSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '201': {
          description: 'Reaction added successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(ReactionSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Adding reaction is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '403': {
          description: 'The Matrix account of the user can not react in the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the reaction or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ reaction: v.pipe(v.string(), v.description('Emoji to add')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    describeRoute({
      operationId: 'reaction-delete',
      summary: 'Delete a reaction from a message',
      tags: ['reaction'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reaction deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(ReactionSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Deleting reaction is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '403': {
          description:
            'The Matrix account of the user can not remove the reaction in the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the removal or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator('query', v.object({ reaction: v.string() })),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    describeRoute({
      operationId: 'recording-start',
      summary: 'Start the recording',
      description: 'Required capability: `recording-v1`',
      tags: ['recording'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording started successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Starting recording is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        status: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Type of the recording'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    describeRoute({
      operationId: 'recording-stop',
      summary: 'Stop the recording',
      description: 'Required capability: `recording-v1`',
      tags: ['recording'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording stopped successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Stopping recording is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/notification',
    describeRoute({
      operationId: 'recording-notification-dismiss',
      summary: 'Dismiss the store call recording notification',
      tags: ['recording'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Notification dismissed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Dismissing notification is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/retry',
    describeRoute({
      operationId: 'recording-retry-task',
      summary: 'Retry a failed transcription or summary of a call recording',
      tags: ['recording'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task rescheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Retrying the task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the failed task'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the notification to be dismissed'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/share-chat',
    describeRoute({
      operationId: 'recording-share-to-chat',
      summary: 'Share the recorded file to the chat',
      tags: ['recording'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording shared to chat successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Sharing recording to chat is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the file'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the notification to be dismissed'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    describeRoute({
      operationId: 'room-get-rooms',
      summary: 'Get all currently existent rooms which the user has joined',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Return list of rooms',
          headers: {
            'X-Nextcloud-Talk-Hash': { schema: { type: 'string' } },
            'X-Nextcloud-Talk-Modified-Before': { schema: { type: 'string' } },
            'X-Nextcloud-Talk-Federation-Invites': { schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'query',
      v.object({
        noStatusUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          '0',
        ),
        includeStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        modifiedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        includeLastMessage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    describeRoute({
      operationId: 'room-create-room',
      summary: 'Create a room with a user, a group or a circle',
      description:
        'With the `conversation-creation-all` capability a lot of new options where introduced. Before that only `$roomType`, `$roomName`, `$objectType` and `$objectId` were supported all the time, and `$password` with the `conversation-creation-password` capability In case the `$roomType` is {@see Room::TYPE_ONE_TO_ONE} only the `$invite` or `$participants` parameter is supported.\nThe endpoint can also be used unauthenticated by an external call service by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room already existed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '201': {
          description: 'Room created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '202': {
          description: 'Room created successfully but not all participants could be added',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Room type invalid or missing or invalid password',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'avatar',
                        'classified',
                        'description',
                        'invite',
                        'listable',
                        'lobby',
                        'lobby-timer',
                        'mention-permissions',
                        'message-expiration',
                        'name',
                        'object',
                        'object-id',
                        'object-type',
                        'owner',
                        'password',
                        'permissions',
                        'preset',
                        'read-only',
                        'recording-consent',
                        'sip-enabled',
                        'type',
                      ]),
                      message: v.optional(v.string()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Request not authenticated (missing user session or invalid external call service secret)',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('auth') }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to create room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'avatar',
                        'classified',
                        'description',
                        'invite',
                        'listable',
                        'lobby',
                        'lobby-timer',
                        'mention-permissions',
                        'message-expiration',
                        'name',
                        'object',
                        'object-id',
                        'object-type',
                        'owner',
                        'password',
                        'permissions',
                        'preset',
                        'read-only',
                        'recording-consent',
                        'sip-enabled',
                        'type',
                      ]),
                      message: v.optional(v.string()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'User, group or other target to invite was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'avatar',
                        'classified',
                        'description',
                        'invite',
                        'listable',
                        'lobby',
                        'lobby-timer',
                        'mention-permissions',
                        'message-expiration',
                        'name',
                        'object',
                        'object-id',
                        'object-type',
                        'owner',
                        'password',
                        'permissions',
                        'preset',
                        'read-only',
                        'recording-consent',
                        'sip-enabled',
                        'type',
                      ]),
                      message: v.optional(v.string()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        roomType: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Type of the room'),
          ),
        ),
        invite: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
          ),
          v.metadata({ deprecated: true }),
        ),
        roomName: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        source: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
          ),
          v.metadata({ deprecated: true }),
        ),
        objectType: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        objectId: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
          ),
        ),
        readOnly: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        listable: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            v.description(
              'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        messageExpiration: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description(
            'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
          ),
        ),
        lobbyState: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        lobbyTimer: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            null,
          ),
          v.description(
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          ),
        ),
        sipEnabled: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            v.description(
              'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
              v.maxValue(511n),
            ),
            v.description(
              'Default permissions for participants (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        recordingConsent: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        mentionPermissions: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        description: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
          ),
        ),
        emoji: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
          v.description(
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          ),
        ),
        avatarColor: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
          v.description(
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          ),
        ),
        participants: v.pipe(
          v.optional(InvitationListSchema, []),
          v.description(
            'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
          ),
        ),
        owner: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
          ),
        ),
        preset: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Identifier of the preset that was used (only available with `conversation-preset` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/listed-room',
    describeRoute({
      operationId: 'room-get-listed-rooms',
      summary: 'Get listed rooms with optional search term',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Return list of matching rooms',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator('query', v.object({ searchTerm: v.optional(v.string(), '') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms',
    describeRoute({
      operationId: 'room-get-breakout-rooms',
      summary: 'Get breakout rooms',
      description:
        'All for moderators and in case of "free selection", or the assigned breakout room for other participants',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout rooms returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting breakout rooms is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    describeRoute({
      operationId: 'room-get-single-room',
      summary: 'Get a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room returned',
          headers: { 'X-Nextcloud-Talk-Hash': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    describeRoute({
      operationId: 'room-rename-room',
      summary: 'Rename a room',
      description:
        'The endpoint can also be used unauthenticated by an external call service for its own conversations, by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room renamed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Renaming room is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({ error: v.picklist(['event', 'type', 'value']) }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'The Matrix account of the user can not rename the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The Matrix room or the linked Matrix account of the user was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the change or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        roomName: v.pipe(v.string(), v.description('New name')),
        owner: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    describeRoute({
      operationId: 'room-delete-room',
      summary: 'Delete a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room successfully deleted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Deleting room is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '403': {
          description: 'Conversation is preserved',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('preserved') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/note-to-self',
    describeRoute({
      operationId: 'room-get-note-to-self-conversation',
      summary: 'Get the "Note to self" conversation for the user',
      description: 'It will be automatically created when it is currently missing',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room returned successfully',
          headers: { 'X-Nextcloud-Talk-Hash': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    describeRoute({
      operationId: 'room-add-to-favorites',
      summary: 'Add a room to the favorites',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully added room to favorites',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    describeRoute({
      operationId: 'room-remove-from-favorites',
      summary: 'Remove a room from the favorites',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully removed room from favorites',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify',
    describeRoute({
      operationId: 'room-set-notification-level',
      summary: 'Update the notification level for a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Notification level updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating notification level is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('level') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify-calls',
    describeRoute({
      operationId: 'room-set-notification-calls',
      summary: 'Update call notifications',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call notification level updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating call notification level is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('level') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/description',
    describeRoute({
      operationId: 'room-set-description',
      summary: 'Update the description of a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Description updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating description is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({ error: v.picklist(['event', 'type', 'value']) }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'The Matrix account of the user can not change the topic of the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The Matrix room or the linked Matrix account of the user was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the change or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/object',
    describeRoute({
      operationId: 'room-unbind-room-from-object',
      summary: 'Unbind a room from its object to prevent automatic retention',
      description: 'Required capability: `unbind-conversation`',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room successfully unbound',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Unbinding room is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('object-type') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    describeRoute({
      operationId: 'room-get-participants',
      summary: 'Get a list of participants for a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participants returned',
          headers: { 'X-Nextcloud-Has-User-Statuses': { schema: { type: 'boolean' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions for getting participants',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        includeStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    describeRoute({
      operationId: 'room-sync-participants',
      summary: 'Synchronize the participants of a conversation with the given list',
      description:
        'Only available for the external call service. Participants missing from the list are removed (except owners), participants new in the list are added.',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participants synchronized successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '202': {
          description: 'Participants synchronized but not all participants could be added',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Room is not an external call service conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['owner', 'room', 'room-type']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Invalid external call service secret',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('auth') }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Owner is not an owner of the conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['owner', 'room', 'room-type']) }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Room or owner not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['owner', 'room', 'room-type']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-external-service-jwt': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        owner: v.pipe(
          v.string(),
          v.description('User ID of an owner of the conversation that will be used as actor'),
        ),
        participants: v.pipe(
          v.optional(InvitationListSchema, []),
          v.description('List of participants the conversation should have grouped by type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    describeRoute({
      operationId: 'room-add-participant-to-room',
      summary: 'Add a participant to a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description:
            'Participant successfully added, in Matrix conversations the user is invited and added once they accepted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(
                      v.object({
                        type: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'Adding participant is not possible, e.g. when the user is banned or an email, phone number or federated user is added to a classified conversation (check error attribute of response for detail key)',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'ban',
                          'classified',
                          'cloud-id',
                          'federation',
                          'moderator',
                          'new-participant',
                          'outgoing',
                          'reach-remote',
                          'room-type',
                          'sip',
                          'source',
                          'trusted-servers',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'The Matrix account of the user can not invite to the Matrix room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'User, group or other target to invite was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'ban',
                          'classified',
                          'cloud-id',
                          'federation',
                          'moderator',
                          'new-participant',
                          'outgoing',
                          'reach-remote',
                          'room-type',
                          'sip',
                          'source',
                          'trusted-servers',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-out is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'ban',
                        'classified',
                        'cloud-id',
                        'federation',
                        'moderator',
                        'new-participant',
                        'outgoing',
                        'reach-remote',
                        'room-type',
                        'sip',
                        'source',
                        'trusted-servers',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the invite or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        newParticipant: v.pipe(v.string(), v.description('New participant')),
        source: v.pipe(
          v.optional(
            v.picklist([
              'users',
              'groups',
              'circles',
              'emails',
              'federated_users',
              'phones',
              'teams',
            ]),
            'users',
          ),
          v.description('Source of the participant'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms/participants',
    describeRoute({
      operationId: 'room-get-breakout-room-participants',
      summary: 'Get the breakout room participants for a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Breakout room participants returned',
          headers: { 'X-Nextcloud-Has-User-Statuses': { schema: { type: 'boolean' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting breakout room participants is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get breakout room participants',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        includeStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/self',
    describeRoute({
      operationId: 'room-remove-self-from-room',
      summary: 'Remove the current user from a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participant removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Removing participant is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist(['announcement', 'last-moderator', 'participant']),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'The Matrix account of the user is not active anymore',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Participant not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist(['announcement', 'last-moderator', 'participant']),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '502': {
          description:
            'The Matrix homeserver rejected leaving the Matrix room or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees',
    describeRoute({
      operationId: 'room-remove-attendee-from-room',
      summary: 'Remove an attendee from a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Attendee removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Removing attendee is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'announcement',
                          'last-moderator',
                          'owner',
                          'participant',
                          'room-type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'Removing attendee is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'announcement',
                          'last-moderator',
                          'owner',
                          'participant',
                          'room-type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Attendee not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'announcement',
                          'last-moderator',
                          'owner',
                          'participant',
                          'room-type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the removal or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    describeRoute({
      operationId: 'room-make-public',
      summary: 'Allowed guests to join conversation',
      description:
        'Required capability: `conversation-creation-password` for `string $password` parameter',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Allowed guests successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Allowing guests is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'breakout-room',
                        'classified',
                        'type',
                        'value',
                        'password',
                      ]),
                      message: v.optional(v.string()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Conversation is preserved',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('preserved') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'New password (only available with `conversation-creation-password` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    describeRoute({
      operationId: 'room-make-private',
      summary: 'Disallowed guests to join conversation',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room unpublished Disallowing guests successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Disallowing guests is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['breakout-room', 'classified', 'type', 'value']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Conversation is preserved',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('preserved') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/read-only',
    describeRoute({
      operationId: 'room-set-read-only',
      summary: 'Set read-only state of a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Read-only state updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating read-only state is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['type', 'value']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New read-only state'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/listable',
    describeRoute({
      operationId: 'room-set-listable',
      summary: 'Make a room listable',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Made room listable successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Making room listable is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist(['breakout-room', 'classified', 'type', 'value']),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Conversation is preserved',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('preserved') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        scope: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          v.description('Scope where the room is listable'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mention-permissions',
    describeRoute({
      operationId: 'room-set-mention-permissions',
      summary: 'Update the mention permissions for a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Permissions updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({ error: v.picklist(['breakout-room', 'type', 'value']) }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.union([v.literal(0n), v.literal(1n)]),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        mentionPermissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New mention permissions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/password',
    describeRoute({
      operationId: 'room-set-password',
      summary: 'Set a password for a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Password set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Setting password is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['breakout-room', 'type', 'value']),
                      message: v.optional(v.string()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ password: v.pipe(v.string(), v.description('New password')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    describeRoute({
      operationId: 'room-archive-conversation',
      summary: 'Archive a conversation',
      description: 'Required capability: `archived-conversations-v2`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was archived',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    describeRoute({
      operationId: 'room-unarchive-conversation',
      summary: 'Unarchive a conversation',
      description: 'Required capability: `archived-conversations-v2`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was unarchived',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    describeRoute({
      operationId: 'room-preserve-conversation',
      summary: 'Preserve a conversation',
      description:
        'While preserved the conversation can not be deleted, its chat history can not be cleared and the guests (public link) and joinable (listable) settings can not be changed.\nRequired capability: `preserve-conversation`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was preserved',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Only the owner can preserve a conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('permissions') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    describeRoute({
      operationId: 'room-unpreserve-conversation',
      summary: 'Stop preserving a conversation',
      description: 'Required capability: `preserve-conversation`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation is not preserved anymore',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Only the owner can stop preserving a conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('permissions') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/tags',
    describeRoute({
      operationId: 'room-assign-tags',
      summary: 'Assign conversation tags',
      description: 'Required capability: `conversation-tags`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation tags updated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        tagIds: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('IDs of tags to assign (empty array to unassign all)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    describeRoute({
      operationId: 'room-mark-conversation-as-important',
      summary: 'Mark a conversation as important (still sending notifications while on DND)',
      description: 'Required capability: `important-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was marked as important',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    describeRoute({
      operationId: 'room-mark-conversation-as-unimportant',
      summary: 'Mark a conversation as unimportant (no longer sending notifications while on DND)',
      description: 'Required capability: `important-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was marked as unimportant',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    describeRoute({
      operationId: 'room-mark-conversation-as-sensitive',
      summary:
        'Mark a conversation as sensitive (no last message is visible / no push preview is shown)',
      description: 'Required capability: `sensitive-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was marked as sensitive',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    describeRoute({
      operationId: 'room-mark-conversation-as-insensitive',
      summary:
        'Mark a conversation as insensitive (last message is visible / push preview is shown)',
      description: 'Required capability: `sensitive-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation was marked as insensitive',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'Marking the conversation as insensitive is not possible (e.g. classified conversation)',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('classified') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    describeRoute({
      operationId: 'room-join-room',
      summary: 'Join a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Room joined successfully',
          headers: { 'X-Nextcloud-Talk-Proxy-Hash': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request when the external call access check failed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['field', 'response']) }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Joining room is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['ban', 'password']) }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '409': {
          description: 'Session already exists',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      sessionId: v.string(),
                      inCall: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      lastPing: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        password: v.pipe(v.optional(v.string(), ''), v.description('Password of the room')),
        force: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Create a new session if necessary'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    describeRoute({
      operationId: 'room-leave-room',
      summary: 'Leave a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully left the room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/state',
    describeRoute({
      operationId: 'room-set-session-state',
      summary: 'Set active state for a session',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Session state set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The provided new state was invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'The participant did not have a session',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('of the room'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    describeRoute({
      operationId: 'room-promote-moderator',
      summary: 'Promote an attendee to moderator or owner',
      description: 'Required capability: `promote-demote-owner` for `int $participantType`',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Attendee promoted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Promoting attendee is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'Promoting attendee is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Attendee not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the change or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        attendeeId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the attendee'),
        ),
        participantType: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    describeRoute({
      operationId: 'room-demote-moderator',
      summary: 'Demote an attendee from moderator or owner',
      description: 'Required capability: `promote-demote-owner` for `int $participantType`',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Attendee demoted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Demoting attendee is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'Demoting attendee is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Attendee not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'actor-type',
                          'last-moderator',
                          'moderator',
                          'participant',
                          'participant-type',
                          'room-type',
                          'self',
                          'type',
                        ]),
                      }),
                    }),
                  }),
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({
                        error: v.picklist([
                          'account',
                          'encrypted',
                          'matrix',
                          'message',
                          'permission',
                        ]),
                      }),
                    }),
                  }),
                ]),
              ),
            },
          },
        },
        '502': {
          description: 'The Matrix homeserver rejected the change or could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'account',
                        'encrypted',
                        'matrix',
                        'message',
                        'permission',
                      ]),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        attendeeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        participantType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/permissions/:mode',
    describeRoute({
      operationId: 'room-set-permissions',
      summary: 'Update the permissions of a room',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Permissions updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({ error: v.picklist(['breakout-room', 'mode', 'type', 'value']) }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                            v.maxValue(511n),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        mode: v.picklist(['call', 'default']),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions',
    describeRoute({
      operationId: 'room-set-attendee-permissions',
      summary: 'Update the permissions of an attendee',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Permissions updated successfully',
          headers: {
            'X-Nextcloud-Has-User-Statuses': { schema: { type: 'boolean', enum: [true] } },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist([
                          'participant',
                          'method',
                          'moderator',
                          'room-type',
                          'type',
                          'value',
                        ]),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                            v.maxValue(511n),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to update permissions',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist([
                          'participant',
                          'method',
                          'moderator',
                          'room-type',
                          'type',
                          'value',
                        ]),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                            v.maxValue(511n),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Attendee not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist([
                          'participant',
                          'method',
                          'moderator',
                          'room-type',
                          'type',
                          'value',
                        ]),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                            v.maxValue(511n),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        attendeeId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the attendee'),
        ),
        method: v.pipe(
          v.picklist(['set', 'remove', 'add']),
          v.description("Method of updating permissions ('set', 'remove', 'add')"),
        ),
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions/all',
    describeRoute({
      operationId: 'room-set-all-attendees-permissions',
      summary: 'Update the permissions of all attendees',
      deprecated: true,
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Permissions updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        method: v.pipe(
          v.picklist(['set', 'remove', 'add']),
          v.description("Method of updating permissions ('set', 'remove', 'add')"),
        ),
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/lobby',
    describeRoute({
      operationId: 'room-set-lobby',
      summary: 'Update the lobby state for a room',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Lobby state updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating lobby state is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['breakout-room', 'object', 'type', 'value']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New state'),
        ),
        timer: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            null,
          ),
          v.description('Timer when the lobby will be removed'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/sip',
    describeRoute({
      operationId: 'room-setsip-enabled',
      summary: 'Update SIP enabled state',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'SIP enabled state updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating SIP enabled state is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist([
                          'breakout-room',
                          'classified',
                          'token',
                          'type',
                          'value',
                        ]),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'User not found',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.object({ error: v.literal('config') }),
                    }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to update SIP enabled state',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('config') }),
                  }),
                }),
              ),
            },
          },
        },
        '412': {
          description: 'SIP not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('config') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          v.description('New state'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/recording-consent',
    describeRoute({
      operationId: 'room-set-recording-consent',
      summary: 'Set recording consent requirement for this conversation',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording consent requirement set successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Setting recording consent requirement is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['breakout-room', 'call', 'classified', 'value']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '412': {
          description: 'No recording server is configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('config') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        recordingConsent: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/resend-invitations',
    describeRoute({
      operationId: 'room-resend-invitations',
      summary: 'Resend invitations',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invitation resent successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Attendee not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          attendeeId: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            v.description('ID of the attendee'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/message-expiration',
    describeRoute({
      operationId: 'room-set-message-expiration',
      summary: 'Update message expiration time',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message expiration time updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating message expiration time is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([
                      v.object({
                        error: v.picklist(['breakout-room', 'type', 'value']),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                      }),
                      v.object({
                        error: v.literal('forced'),
                        forced: v.optional(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                      }),
                    ]),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        seconds: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('New time'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/import-emails',
    describeRoute({
      operationId: 'room-import-emails-as-participants',
      summary: 'Import a list of email attendees',
      description:
        'Content format is comma separated values: - Header line is required and must match `"email","name"` or `"email"` - One entry per line (e.g. `"John Doe","john@example.tld"`)\nRequired capability: `email-csv-import`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'All entries imported successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      invites: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      duplicates: v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      invalid: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                      invalidLines: v.optional(
                        v.array(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(-1n),
                          v.maxValue(6n),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description:
            'Import was not successful, e.g. when the conversation is classified. When message is provided the string is in user language and should be displayed as an error.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist([
                        'classified',
                        'room',
                        'file',
                        'header-email',
                        'header-name',
                        'rows',
                      ]),
                      message: v.optional(v.string()),
                      invites: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                      duplicates: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                      invalid: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(0n),
                        ),
                      ),
                      invalidLines: v.optional(
                        v.array(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                          v.minValue(-1n),
                          v.maxValue(6n),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        testRun: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/capabilities',
    describeRoute({
      operationId: 'room-get-capabilities',
      summary: 'Get capabilities for a room',
      description:
        'See "Capability handling in federated conversations" in https://github.com/nextcloud/spreed/issues/10680 to learn which capabilities should be considered from the local server or from the remote server.',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Get capabilities successfully',
          headers: {
            'X-Nextcloud-Talk-Hash': { schema: { type: 'string' } },
            'X-Nextcloud-Talk-Proxy-Hash': { schema: { type: 'string' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([CapabilitiesSchema, v.any()]),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/meeting',
    describeRoute({
      operationId: 'room-schedule-meeting',
      summary: 'Schedule a meeting for a conversation',
      description: 'Required capability: `schedule-meeting`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Meeting scheduled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Meeting could not be created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['calendar', 'conversation', 'email', 'end', 'start']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        calendarUri: v.pipe(
          v.string(),
          v.description(
            "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
          ),
        ),
        start: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp when the meeting starts'),
        ),
        attendeeIds: v.pipe(
          v.optional(
            v.nullable(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            null,
          ),
          v.description(
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          ),
        ),
        end: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description(
            'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
          ),
        ),
        title: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Title or summary of the event, falling back to the conversation name if none is given',
          ),
        ),
        description: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Description of the event, falling back to the conversation description if none is given',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    describeRoute({
      operationId: 'room-mute-conversation',
      summary:
        'Mute chat notifications in a conversation until a specific time. Does not alter notification settings for the attendee.',
      description: 'Required capability: `mute-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation muted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Timestamp is in the past',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('mute-until') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        muteUntil: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp until notifications are muted'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    describeRoute({
      operationId: 'room-unmute-conversation',
      summary:
        'Unmute chat notifications in a conversation, when they were muted before. Does not alter notification settings for the attendee.',
      description: 'Required capability: `mute-conversations`',
      tags: ['room'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Conversation unmuted',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/user',
    describeRoute({
      operationId: 'settings-set-user-setting',
      summary: 'Update user setting',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User setting updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating user setting is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        key: v.pipe(
          v.picklist(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds']),
          v.description('Key to update'),
        ),
        value: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.string(),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ]),
            ),
            v.description('New value for the key'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/settings',
    describeRoute({
      operationId: 'signaling-get-settings',
      summary: 'Get the signaling settings',
      tags: ['internal_signaling', 'external_signaling'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Signaling settings returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Recording request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v3'), 'v3') })),
    validator('query', v.object({ token: v.optional(v.string(), '') })),
    validator(
      'header',
      v.object({
        'talk-recording-random': v.optional(v.string()),
        'talk-recording-checksum': v.optional(v.string()),
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    describeRoute({
      operationId: 'signaling-pull-messages',
      summary: 'Get signaling messages',
      tags: ['internal_signaling'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Signaling messages returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(
                      v.object({
                        type: v.string(),
                        data: v.union([v.array(SignalingSessionSchema), v.string()]),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting signaling messages is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Session, room or participant not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(
                      v.object({
                        type: v.string(),
                        data: v.union([v.array(SignalingSessionSchema), v.string()]),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '409': {
          description: 'Session killed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(
                      v.object({
                        type: v.string(),
                        data: v.union([v.array(SignalingSessionSchema), v.string()]),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    describeRoute({
      operationId: 'signaling-send-messages',
      summary: 'Send signaling messages',
      tags: ['internal_signaling'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Signaling message sent successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Sending signaling message is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ messages: v.pipe(v.string(), v.description('JSON encoded messages')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    describeRoute({
      operationId: 'temp_avatar-post-avatar',
      summary: 'Upload your avatar as a user',
      tags: ['user_avatar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar uploaded successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Uploading avatar is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    describeRoute({
      operationId: 'temp_avatar-delete-avatar',
      summary: 'Delete your avatar as a user',
      tags: ['user_avatar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Deleting avatar is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('avatar') }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/recent',
    describeRoute({
      operationId: 'thread-get-recent-active-threads',
      summary: 'Get recent active threads in a conversation',
      description: 'Required capability: `threads`',
      tags: ['thread'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of threads returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(50n),
          ),
          '50',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/subscribed-threads',
    describeRoute({
      operationId: 'thread-get-subscribed-threads',
      summary: 'Get subscribed threads for a user',
      description: 'Required capability: `threads`',
      tags: ['thread'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of threads returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '100',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    describeRoute({
      operationId: 'thread-get-thread',
      summary: 'Get thread info of a single thread',
      description: 'Required capability: `threads`',
      tags: ['thread'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Thread info returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Thread not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['thread', 'status']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        threadId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    describeRoute({
      operationId: 'thread-rename-thread',
      summary: 'Rename a thread',
      description: 'Required capability: `threads`',
      tags: ['thread'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Thread renamed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'When the provided title is empty',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('title') }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Not allowed, either not the original author or not a moderator',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('permission') }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Thread not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.literal('thread') }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        threadId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        threadTitle: v.pipe(v.string(), v.description('New thread title, must not be empty')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId/notify',
    describeRoute({
      operationId: 'thread-set-notification-level',
      summary: 'Set notification level for a specific thread',
      description: 'Required capability: `threads`',
      tags: ['thread'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully set notification level for thread',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Notification level was invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['level', 'message', 'status', 'top-most']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Message or top most message not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      error: v.picklist(['level', 'message', 'status', 'top-most']),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size',
    describeRoute({
      operationId: 'avatar-get-user-proxy-avatar-without-room',
      summary: 'Get the avatar of a cloudId user when inviting users while creating a conversation',
      tags: ['avatar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloudId: v.string(),
        darkTheme: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size/dark',
    describeRoute({
      operationId: 'avatar-get-user-proxy-avatar-dark-without-room',
      summary:
        'Get the dark mode avatar of a cloudId user when inviting users while creating a conversation',
      tags: ['avatar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator('query', v.object({ cloudId: v.string() })),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size',
    describeRoute({
      operationId: 'avatar-get-user-proxy-avatar',
      summary: 'Get the avatar of a cloudId user',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloudId: v.string(),
        darkTheme: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size/dark',
    describeRoute({
      operationId: 'avatar-get-user-proxy-avatar-dark',
      summary: 'Get the dark mode avatar of a cloudId user',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User avatar returned',
          content: { '*/*': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator('query', v.object({ cloudId: v.string() })),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    describeRoute({
      operationId: 'federation-accept-share',
      summary: 'Accept a federation invites',
      description: '🚧 Draft: Still work in progress',
      tags: ['federation'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invite accepted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invite can not be accepted (maybe it was accepted already)',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Invite can not be found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '410': {
          description: 'Remote server could not be reached to notify about the acceptance',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    describeRoute({
      operationId: 'federation-reject-share',
      summary: 'Decline a federation invites',
      description: '🚧 Draft: Still work in progress',
      tags: ['federation'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invite declined successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'Invite was already accepted, use the "Remove the current user from a room" endpoint instead',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Invite can not be found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation',
    describeRoute({
      operationId: 'federation-get-shares',
      summary: 'Get a list of federation invites',
      description: '🚧 Draft: Still work in progress',
      tags: ['federation'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Get list of received federation invites successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(FederationInviteSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    describeRoute({
      operationId: 'room-join-federated-room',
      summary: 'Join room on the host server using the session id of the federated user',
      description: 'The session id can be null only for requests from Talk < 20.',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Federated user joined the room',
          headers: { 'X-Nextcloud-Talk-Hash': { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          sessionId: v.pipe(
            v.nullable(v.string()),
            v.description('Federated session id to join with'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    describeRoute({
      operationId: 'room-leave-federated-room',
      summary: 'Leave room on the host server using the session id of the federated user',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully left the room',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found (non-federation request)',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator('query', v.object({ sessionId: v.string() })),
    validator(
      'header',
      v.object({
        'x-nextcloud-federation': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/message',
    describeRoute({
      operationId: 'bot-send-message',
      summary: 'Sends a new chat message to the given room',
      description:
        'The author and timestamp are automatically set to the current user/guest and time.',
      tags: ['bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Message sent successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'When the replyTo is invalid or message is empty',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Sending message is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '413': {
          description: 'Message too long',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-bot-random': v.optional(v.string()),
        'x-nextcloud-talk-bot-signature': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The message to send')),
        referenceId: v.pipe(
          v.optional(v.string(), ''),
          v.description('For the message to be able to later identify it again'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Parent id which this message is a reply to'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the chat message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    describeRoute({
      operationId: 'bot-react',
      summary: 'Adds a reaction to a chat message',
      tags: ['bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reaction already exists',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '201': {
          description: 'Reacted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Reacting is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Reacting is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Reaction not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-bot-random': v.optional(v.string()),
        'x-nextcloud-talk-bot-signature': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ reaction: v.pipe(v.string(), v.description('Reaction to add')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    describeRoute({
      operationId: 'bot-delete-reaction',
      summary: 'Deletes a reaction from a chat message',
      tags: ['bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reaction deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Reacting is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Reacting is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Reaction not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ reaction: v.string() })),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-bot-random': v.optional(v.string()),
        'x-nextcloud-talk-bot-signature': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/ask-features',
    describeRoute({
      operationId: 'bot-get-bot-features',
      summary: 'Get the features that are enabled for the requesting bot',
      description:
        'Allows bots to check which features an administrator has enabled for them, without requiring administrator credentials. The request is signed with the shared bot secret like all other bot requests: the signature is computed over the random seed and the conversation token sent in the request body, which is used to look the bot up. Keeping the token in the signed body binds the request to the conversation, so the signature headers on their own cannot be replayed.\nRequired capability: `bot-features-api`',
      tags: ['bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bot features returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Missing or malformed signature headers',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Bot could not be verified for the conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-bot-random': v.optional(v.string()),
        'x-nextcloud-talk-bot-signature': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', v.object({ token: v.pipe(v.string(), v.description('Conversation token')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/admin',
    describeRoute({
      operationId: 'bot-admin-list-bots',
      summary: 'List admin bots',
      description: 'This endpoint requires admin access',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bot list returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotWithDetailsSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/certificate/expiration',
    describeRoute({
      operationId: 'certificate-get-certificate-expiration',
      summary:
        'Get the certificate expiration for a configured TURN, STUN, signaling or recording server',
      description: 'This endpoint requires admin access',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Certificate expiration returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      expiration_in_days: v.nullable(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting certificate expiration is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator('query', v.object({ host: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/requesttrial',
    describeRoute({
      operationId: 'hosted_signaling_server-request-trial',
      summary: 'Request a trial account',
      description: 'This endpoint requires admin access',
      tags: ['hosted_signaling_server'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Trial requested successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Requesting trial is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        url: v.pipe(v.string(), v.description('Server URL')),
        name: v.pipe(v.string(), v.description('Display name of the user')),
        email: v.pipe(v.string(), v.description('Email of the user')),
        language: v.pipe(v.string(), v.description('Language of the user')),
        country: v.pipe(v.string(), v.description('Country of the user')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/delete',
    describeRoute({
      operationId: 'hosted_signaling_server-delete-account',
      summary: 'Delete the account',
      description: 'This endpoint requires admin access',
      tags: ['hosted_signaling_server'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '204': { description: 'Account deleted successfully' },
        '400': {
          description: 'Deleting account is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    describeRoute({
      operationId: 'matrix_admin-list-homeservers',
      summary: 'List configured homeservers',
      description: 'This endpoint requires admin access',
      tags: ['matrix_admin'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Homeservers returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(MatrixHomeserverSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    describeRoute({
      operationId: 'matrix_admin-add-homeserver',
      summary: 'Add a homeserver (resolves .well-known and validates /versions)',
      description: 'This endpoint requires admin access',
      tags: ['matrix_admin'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Homeserver added',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid or duplicate server name',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '502': {
          description: 'Server unreachable or not a Matrix homeserver',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        serverName: v.pipe(v.string(), v.description('Matrix server name, e.g. example.org')),
        name: v.pipe(v.optional(v.string(), ''), v.description('Label shown to users')),
        baseUrl: v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional client API base URL override'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    describeRoute({
      operationId: 'matrix_admin-update-homeserver',
      summary: 'Update a homeserver',
      description: 'This endpoint requires admin access',
      tags: ['matrix_admin'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Homeserver updated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Homeserver not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'New base URL is not a Matrix homeserver',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
        enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), null),
          v.description('Whether users may link accounts on it'),
        ),
        baseUrl: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New client API base URL'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    describeRoute({
      operationId: 'matrix_admin-remove-homeserver',
      summary: 'Remove a homeserver',
      description: 'This endpoint requires admin access',
      tags: ['matrix_admin'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Homeserver removed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Users still have accounts linked on the homeserver',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['accounts', 'homeserver']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Homeserver not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['accounts', 'homeserver']) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id/test',
    describeRoute({
      operationId: 'matrix_admin-test-homeserver',
      summary: 'Test the connection to a homeserver (re-fetches /versions)',
      description: 'This endpoint requires admin access',
      tags: ['matrix_admin'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Connection works',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Homeserver not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'Server unreachable',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/version',
    describeRoute({
      operationId: 'matterbridge_settings-get-matterbridge-version',
      summary: 'Get Matterbridge version',
      description: 'This endpoint requires admin access',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bridge version returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.string() }) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting bridge version is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge',
    describeRoute({
      operationId: 'matterbridge_settings-stop-all-bridges',
      summary: 'Stop all bridges',
      description: 'This endpoint requires admin access',
      tags: ['matterbridge'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'All bridges stopped successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '406': {
          description: 'Stopping all bridges is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/welcome/:serverId',
    describeRoute({
      operationId: 'recording-get-welcome-message',
      summary: 'Get the welcome message of a recording server',
      description: 'This endpoint requires admin access',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Welcome message returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.number() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Recording server not found or not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        serverId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/sip',
    describeRoute({
      operationId: 'settings-setsip-settings',
      summary: 'Update SIP bridge settings',
      description: 'This endpoint requires admin access',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Successfully set new SIP settings',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        sipGroups: v.pipe(v.optional(v.array(v.string()), []), v.description('New SIP groups')),
        dialInInfo: v.pipe(v.optional(v.string(), ''), v.description('New dial info')),
        sharedSecret: v.pipe(v.optional(v.string(), ''), v.description('New shared secret')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/welcome/:serverId',
    describeRoute({
      operationId: 'signaling-get-welcome-message',
      summary: 'Get the welcome message from a signaling server',
      description:
        'Only available for logged-in users because guests can not use the apps right now.\nThis endpoint requires admin access',
      tags: ['settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Welcome message returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      version: v.string(),
                      warning: v.optional(v.string()),
                      features: v.optional(v.pipe(v.array(v.string()), v.minLength(1))),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Signaling server not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.string(), version: v.optional(v.string()) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        serverId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/backend',
    describeRoute({
      operationId: 'recording-backend',
      summary: 'Update the recording status as a backend',
      tags: ['recording'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording status updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Updating recording status is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.object({ code: v.string(), message: v.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to update recording status',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.object({ code: v.string(), message: v.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Room not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.object({ code: v.string(), message: v.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') })),
    validator(
      'header',
      v.object({
        'talk-recording-random': v.optional(v.string()),
        'talk-recording-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/request-upload',
    describeRoute({
      operationId: 'recording-request-upload',
      summary: 'Request a temporary upload share for a recording',
      description:
        'Creates a password-protected public link share with create-only permissions on the per-room recording folder, so the recording backend can upload a large recording via the chunked public WebDAV API.\nChunked uploading works the same way as it does for clients, documented in https://docs.nextcloud.com/server/latest/developer_manual/client_apis/WebDAV/chunking.html#chunked-upload-v2\n- Base URL: `public.php/dav/uploads/$SHARETOKEN` - HTTP user: share token - HTTP password: share password\nAfter the upload and assembling is finished call the `/api/{apiVersion}/recording/{token}/store` endpoint {@see self::store()} and provide the file name, to trigger the notification for the moderator.\nRequired capability: `recording-chunked-upload`',
      tags: ['recording'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Upload share created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      token: v.string(),
                      password: v.string(),
                      fileName: v.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Creating the upload share is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Missing permissions to request the upload share',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.object({ code: v.string(), message: v.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-recording-random': v.optional(v.string()),
        'talk-recording-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        owner: v.pipe(v.string(), v.description('User that will own the recording file.')),
        fileName: v.pipe(
          v.string(),
          v.description(
            'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/store',
    describeRoute({
      operationId: 'recording-store',
      summary: 'Store the recording',
      description:
        'When a `fileName` is provided the recording is expected to have been uploaded already through a share requested with {@see self::requestUpload()}, and only the post-processing is run. Otherwise the recording is read from the multipart `file` upload.\nRequired capability: `recording-v1`',
      tags: ['recording'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recording stored successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Storing recording is not possible',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ error: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Missing permissions to store recording',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.object({ code: v.string(), message: v.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-recording-random': v.optional(v.string()),
        'talk-recording-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        owner: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
            ),
          ),
        ),
        fileName: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/pin/:pin',
    describeRoute({
      operationId: 'room-verify-dial-in-pin-deprecated',
      summary: 'Verify a dial-in PIN (SIP bridge)',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participant returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Participant not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-in is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pin: v.pipe(v.string(), v.regex(/^\d{7,32}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialin',
    describeRoute({
      operationId: 'room-verify-dial-in-pin',
      summary: 'Verify a dial-in PIN (SIP bridge)',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participant returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Participant not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-in is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({ pin: v.pipe(v.string(), v.description('PIN the participant used to dial-in')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/direct-dial-in',
    describeRoute({
      operationId: 'room-direct-dial-in',
      summary: 'Direct dial-in (SIP bridge)',
      description: 'Required capability: `sip-direct-dialin`',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call conversation created',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Number is not assigned to any user',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '500': {
          description: 'Error occurred while creating conversation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-in is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') })),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        phoneNumber: v.pipe(v.string(), v.description('Phone number that is called')),
        caller: v.pipe(v.string(), v.description('Phone number of the person calling in')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialout',
    describeRoute({
      operationId: 'room-verify-dial-out-number',
      summary: 'Verify a dial-out number (SIP bridge)',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participant created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Phone number and details could not be confirmed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Phone number is not invited as a participant',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-out is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        number: v.pipe(v.string(), v.description('E164 formatted phone number')),
        options: v.pipe(
          v.optional(
            v.partial(
              v.object({
                actorId: v.string(),
                actorType: v.string(),
                attendeeId: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            {},
          ),
          v.description('Additional details to verify the validity of the request'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/open-dial-in',
    describeRoute({
      operationId: 'room-create-guest-by-dial-in',
      summary: 'Create a guest by their dial-in',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Participant created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'SIP not enabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/rejected-dialout',
    describeRoute({
      operationId: 'room-rejected-dial-out-request',
      summary: 'Reset call ID of a dial-out participant when the SIP gateway rejected it',
      tags: ['room'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Call ID reset',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Call ID mismatch or attendeeId not found in $options',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'SIP request invalid',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Participant was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '501': {
          description: 'SIP dial-out is not configured',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    ),
    validator('query', v.object({ callId: v.string(), options: v.optional(v.string()) })),
    validator(
      'header',
      v.object({
        'talk-sipbridge-random': v.optional(v.string()),
        'talk-sipbridge-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/backend',
    describeRoute({
      operationId: 'signaling-backend',
      summary: 'Backend API to query information required for standalone signaling servers',
      description:
        'See sections "Backend validation" in https://nextcloud-spreed-signaling.readthedocs.io/en/latest/standalone-signaling-api-v1/#backend-requests',
      tags: ['signaling'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Always, sorry about that',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({
                      type: v.string(),
                      error: v.optional(v.object({ code: v.string(), message: v.string() })),
                      auth: v.optional(
                        v.object({
                          version: v.string(),
                          userid: v.optional(v.string()),
                          user: v.optional(v.record(v.string(), v.object({}))),
                        }),
                      ),
                      room: v.optional(
                        v.object({
                          version: v.string(),
                          roomid: v.optional(v.string()),
                          properties: v.optional(v.record(v.string(), v.object({}))),
                          permissions: v.optional(v.array(v.string())),
                          session: v.optional(v.record(v.string(), v.object({}))),
                        }),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ apiVersion: v.optional(v.literal('v3'), 'v3') })),
    validator(
      'header',
      v.object({
        'spreed-signaling-random': v.optional(v.string()),
        'spreed-signaling-checksum': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
