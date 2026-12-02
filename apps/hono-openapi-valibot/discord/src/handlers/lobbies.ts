import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AllowedMentionTypesSchema,
  BulkLobbyMemberRequestSchema,
  ChannelSelectDefaultValueSchema,
  LobbyGuildInviteResponseSchema,
  LobbyMemberRequestSchema,
  LobbyMemberResponseSchema,
  LobbyMessageResponseSchema,
  LobbyResponseSchema,
  RichEmbedAudioSchema,
  RichEmbedAuthorSchema,
  RichEmbedFooterSchema,
  RichEmbedProviderSchema,
  RoleSelectDefaultValueSchema,
  SDKMessageRequestSchema,
  SnowflakeTypeSchema,
  UnfurledMediaRequestSchema,
  UnfurledMediaRequestWithAttachmentReferenceRequiredSchema,
  UserSelectDefaultValueSchema,
  ClientErrorResponseResponse,
  ClientRatelimitedResponseResponse,
} from '../components'

export const lobbiesHandler = new Hono()
  .put(
    '/lobbies',
    describeRoute({
      operationId: 'create_or_join_lobby',
      responses: {
        '200': {
          description: '200 response for create_or_join_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator(
      'json',
      v.object({
        idle_timeout_seconds: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(5),
              v.maxValue(604800),
            ),
          ),
        ),
        lobby_metadata: v.optional(
          v.nullable(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) => Object.keys(input).length <= 25),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(1024)), value).success,
                ),
              ),
            ),
          ),
        ),
        member_metadata: v.optional(
          v.nullable(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) => Object.keys(input).length <= 25),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(1024)), value).success,
                ),
              ),
            ),
          ),
        ),
        secret: v.pipe(v.string(), v.maxCodePoints(250)),
        flags: v.optional(v.union([v.null(), v.literal(1)])),
        name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lobbies',
    describeRoute({
      operationId: 'create_lobby',
      responses: {
        '201': {
          description: '201 response for create_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          idle_timeout_seconds: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(5),
              v.maxValue(604800),
            ),
          ),
          members: v.nullable(v.pipe(v.array(LobbyMemberRequestSchema), v.maxLength(25))),
          metadata: v.nullable(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) => Object.keys(input).length <= 25),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(1024)), value).success,
                ),
              ),
            ),
          ),
          flags: v.union([v.null(), v.literal(1)]),
          override_event_webhooks_url: v.nullable(
            v.pipe(v.string(), v.url(), v.maxCodePoints(512)),
          ),
          name: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lobbies/:lobby_id',
    describeRoute({
      operationId: 'get_lobby',
      responses: {
        '200': {
          description: '200 response for get_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lobbies/:lobby_id',
    describeRoute({
      description:
        'Deletes the specified lobby if it exists. It is safe to call even if the lobby is already deleted.',
      operationId: 'delete_lobby',
      responses: {
        '204': {
          description: '204 response for delete_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lobbies/:lobby_id',
    describeRoute({
      operationId: 'edit_lobby',
      responses: {
        '200': {
          description: '200 response for edit_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          idle_timeout_seconds: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(5),
              v.maxValue(604800),
            ),
          ),
          metadata: v.nullable(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) => Object.keys(input).length <= 25),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(1024)), value).success,
                ),
              ),
            ),
          ),
          members: v.nullable(v.pipe(v.array(LobbyMemberRequestSchema), v.maxLength(25))),
          flags: v.union([v.null(), v.literal(1)]),
          override_event_webhooks_url: v.nullable(
            v.pipe(v.string(), v.url(), v.maxCodePoints(512)),
          ),
          name: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lobbies/:lobby_id/channel-linking',
    describeRoute({
      operationId: 'edit_lobby_channel_link',
      responses: {
        '200': {
          description: '200 response for edit_lobby_channel_link',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    validator(
      'json',
      v.partial(v.object({ channel_id: v.union([v.null(), SnowflakeTypeSchema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lobbies/:lobby_id/members/@me',
    describeRoute({
      operationId: 'leave_lobby',
      responses: {
        '204': {
          description: '204 response for leave_lobby',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lobbies/:lobby_id/members/@me/invites',
    describeRoute({
      operationId: 'create_linked_lobby_guild_invite_for_self',
      responses: {
        '200': {
          description: '200 response for create_linked_lobby_guild_invite_for_self',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyGuildInviteResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lobbies/:lobby_id/members/bulk',
    describeRoute({
      operationId: 'bulk_update_lobby_members',
      responses: {
        '200': {
          description: '200 response for bulk_update_lobby_members',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: {
            'application/json': {
              schema: resolver(v.nullable(v.array(LobbyMemberResponseSchema))),
            },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    validator(
      'json',
      v.nullable(v.pipe(v.array(BulkLobbyMemberRequestSchema), v.minLength(1), v.maxLength(25))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lobbies/:lobby_id/members/:user_id',
    describeRoute({
      operationId: 'add_lobby_member',
      responses: {
        '200': {
          description: '200 response for add_lobby_member',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyMemberResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema, user_id: SnowflakeTypeSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          metadata: v.nullable(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) => Object.keys(input).length <= 25),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(1024)), value).success,
                ),
              ),
            ),
          ),
          flags: v.union([v.null(), v.literal(1)]),
          additional_name: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lobbies/:lobby_id/members/:user_id',
    describeRoute({
      operationId: 'delete_lobby_member',
      responses: {
        '204': {
          description: '204 response for delete_lobby_member',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema, user_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lobbies/:lobby_id/members/:user_id/invites',
    describeRoute({
      operationId: 'create_linked_lobby_guild_invite_for_user',
      responses: {
        '200': {
          description: '200 response for create_linked_lobby_guild_invite_for_user',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyGuildInviteResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema, user_id: SnowflakeTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lobbies/:lobby_id/messages',
    describeRoute({
      operationId: 'get_lobby_messages',
      responses: {
        '200': {
          description: '200 response for get_lobby_messages',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: {
            'application/json': {
              schema: resolver(v.nullable(v.array(LobbyMessageResponseSchema))),
            },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lobbies/:lobby_id/messages',
    describeRoute({
      operationId: 'create_lobby_message',
      responses: {
        '201': {
          description: '201 response for create_lobby_message',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
          content: { 'application/json': { schema: resolver(LobbyMessageResponseSchema) } },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }, { OAuth2: [] }],
    }),
    validator('param', v.object({ lobby_id: SnowflakeTypeSchema })),
    validator('json', SDKMessageRequestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          content: v.nullable(v.pipe(v.string(), v.maxCodePoints(4000))),
          embeds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      type: v.nullable(v.pipe(v.string(), v.maxCodePoints(152133))),
                      url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2048))),
                      title: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                      color: v.pipe(
                        v.unknown(),
                        v.metadata({ type: ['integer', 'null'], minimum: 0, maximum: 16777215 }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 0, maximum: 16777215 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(0),
                            v.maxValue(16777215),
                          ),
                        ),
                      ),
                      timestamp: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
                      author: v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            RichEmbedAuthorSchema,
                          ]),
                        ),
                      ),
                      image: v.pipe(
                        v.unknown(),
                        v.metadata({
                          oneOf: [
                            { type: 'null' },
                            {
                              type: 'object',
                              properties: {
                                url: { type: ['string', 'null'], maxLength: 2048, format: 'uri' },
                                width: { type: ['integer', 'null'] },
                                height: { type: ['integer', 'null'] },
                                placeholder: { type: ['string', 'null'], maxLength: 64 },
                                placeholder_version: {
                                  type: ['integer', 'null'],
                                  minimum: 0,
                                  maximum: 2147483647,
                                },
                                is_animated: { type: ['boolean', 'null'] },
                                description: { type: ['string', 'null'], maxLength: 4096 },
                              },
                            },
                          ],
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            v.partial(
                              v.object({
                                url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2048))),
                                width: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                height: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                placeholder: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
                                placeholder_version: v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(2147483647),
                                    ),
                                  ),
                                ),
                                is_animated: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                                description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
                              }),
                            ),
                          ]),
                        ),
                      ),
                      thumbnail: v.pipe(
                        v.unknown(),
                        v.metadata({
                          oneOf: [
                            { type: 'null' },
                            {
                              type: 'object',
                              properties: {
                                url: { type: ['string', 'null'], maxLength: 2048, format: 'uri' },
                                width: { type: ['integer', 'null'] },
                                height: { type: ['integer', 'null'] },
                                placeholder: { type: ['string', 'null'], maxLength: 64 },
                                placeholder_version: {
                                  type: ['integer', 'null'],
                                  minimum: 0,
                                  maximum: 2147483647,
                                },
                                is_animated: { type: ['boolean', 'null'] },
                                description: { type: ['string', 'null'], maxLength: 4096 },
                              },
                            },
                          ],
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            v.partial(
                              v.object({
                                url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2048))),
                                width: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                height: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                placeholder: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
                                placeholder_version: v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(2147483647),
                                    ),
                                  ),
                                ),
                                is_animated: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                                description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
                              }),
                            ),
                          ]),
                        ),
                      ),
                      footer: v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            RichEmbedFooterSchema,
                          ]),
                        ),
                      ),
                      fields: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: ['array', 'null'],
                          items: {
                            type: 'object',
                            properties: {
                              name: { type: 'string', maxLength: 256 },
                              value: { type: 'string', maxLength: 1024 },
                              inline: { type: ['boolean', 'null'] },
                            },
                            required: ['name', 'value'],
                          },
                          maxItems: 25,
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                name: v.pipe(v.string(), v.maxCodePoints(256)),
                                value: v.pipe(v.string(), v.maxCodePoints(1024)),
                                inline: v.optional(
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: ['boolean', 'null'] }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                            ),
                            v.maxLength(25),
                          ),
                        ),
                      ),
                      provider: v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            RichEmbedProviderSchema,
                          ]),
                        ),
                      ),
                      video: v.pipe(
                        v.unknown(),
                        v.metadata({
                          oneOf: [
                            { type: 'null' },
                            {
                              type: 'object',
                              properties: {
                                url: { type: ['string', 'null'], maxLength: 2048, format: 'uri' },
                                width: { type: ['integer', 'null'] },
                                height: { type: ['integer', 'null'] },
                                placeholder: { type: ['string', 'null'], maxLength: 64 },
                                placeholder_version: {
                                  type: ['integer', 'null'],
                                  minimum: 0,
                                  maximum: 2147483647,
                                },
                                is_animated: { type: ['boolean', 'null'] },
                                description: { type: ['string', 'null'], maxLength: 4096 },
                              },
                            },
                          ],
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            v.partial(
                              v.object({
                                url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2048))),
                                width: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                height: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['integer', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                                placeholder: v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
                                placeholder_version: v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(2147483647),
                                    ),
                                  ),
                                ),
                                is_animated: v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                                description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
                              }),
                            ),
                          ]),
                        ),
                      ),
                      audio: v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            RichEmbedAudioSchema,
                          ]),
                        ),
                      ),
                    }),
                  ),
                ),
                v.maxLength(10),
              ),
            ),
          ),
          allowed_mentions: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.metadata({ type: 'null' }),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
                v.partial(
                  v.object({
                    parse: v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.union([
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: 'null' }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.null(),
                                  ),
                                  AllowedMentionTypesSchema,
                                ]),
                              ),
                            ),
                          ),
                          v.maxLength(1521),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                      ),
                    ),
                    users: v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.union([
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: 'null' }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.null(),
                                  ),
                                  SnowflakeTypeSchema,
                                ]),
                              ),
                            ),
                          ),
                          v.maxLength(100),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                      ),
                    ),
                    roles: v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.union([
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: 'null' }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.null(),
                                  ),
                                  SnowflakeTypeSchema,
                                ]),
                              ),
                            ),
                          ),
                          v.maxLength(100),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                      ),
                    ),
                    replied_user: v.pipe(
                      v.unknown(),
                      v.metadata({ type: ['boolean', 'null'] }),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                  }),
                ),
              ]),
            ),
          ),
          sticker_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(SnowflakeTypeSchema),
                v.maxLength(3),
              ),
            ),
          ),
          components: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.union([
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      components: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.union([
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.optional(
                                v.nullable(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                ),
                              ),
                              style: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    { title: 'PRIMARY', const: 1 },
                                    { title: 'SECONDARY', const: 2 },
                                    { title: 'SUCCESS', const: 3 },
                                    { title: 'DANGER', const: 4 },
                                    { title: 'LINK', const: 5 },
                                    { title: 'PREMIUM', const: 6 },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [1] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(1),
                                  ),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [2] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(2),
                                  ),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [3] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(3),
                                  ),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [4] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(4),
                                  ),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [5] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(5),
                                  ),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer', enum: [6] }),
                                    v.transform((input) => Number(input)),
                                    v.literal(6),
                                  ),
                                ]),
                              ),
                              label: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              url: v.optional(
                                v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(512))),
                              ),
                              sku_id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.union([
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({ type: 'null' }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.null(),
                                      ),
                                      SnowflakeTypeSchema,
                                    ]),
                                  ),
                                ),
                              ),
                              emoji: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.union([
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({ type: 'null' }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.null(),
                                      ),
                                      v.object({
                                        id: v.optional(
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === 'null' ? null : input,
                                            ),
                                            v.nullable(
                                              v.union([
                                                v.pipe(
                                                  v.unknown(),
                                                  v.metadata({ type: 'null' }),
                                                  v.transform((input) =>
                                                    input === 'null' ? null : input,
                                                  ),
                                                  v.null(),
                                                ),
                                                SnowflakeTypeSchema,
                                              ]),
                                            ),
                                          ),
                                        ),
                                        name: v.pipe(v.string(), v.maxCodePoints(32)),
                                      }),
                                    ]),
                                  ),
                                ),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(100),
                              ),
                              placeholder: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                              ),
                              min_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              max_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 1,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(1),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              required: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              default_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(ChannelSelectDefaultValueSchema),
                                      v.maxLength(25),
                                    ),
                                  ),
                                ),
                              ),
                              channel_types: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['array', 'null'],
                                    items: {
                                      type: 'integer',
                                      oneOf: [
                                        {
                                          title: 'DM',
                                          description: 'A direct message between users',
                                          const: 1,
                                        },
                                        {
                                          title: 'GROUP_DM',
                                          description: 'A direct message between multiple users',
                                          const: 3,
                                        },
                                        {
                                          title: 'GUILD_TEXT',
                                          description: 'A text channel within a server',
                                          const: 0,
                                        },
                                        {
                                          title: 'GUILD_VOICE',
                                          description: 'A voice channel within a server',
                                          const: 2,
                                        },
                                        {
                                          title: 'GUILD_CATEGORY',
                                          description:
                                            'An organizational category that contains up to 50 channels',
                                          const: 4,
                                        },
                                        {
                                          title: 'GUILD_ANNOUNCEMENT',
                                          description:
                                            'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                          const: 5,
                                        },
                                        {
                                          title: 'ANNOUNCEMENT_THREAD',
                                          description:
                                            'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                          const: 10,
                                        },
                                        {
                                          title: 'PUBLIC_THREAD',
                                          description:
                                            'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                          const: 11,
                                        },
                                        {
                                          title: 'PRIVATE_THREAD',
                                          description:
                                            'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                          const: 12,
                                        },
                                        {
                                          title: 'GUILD_STAGE_VOICE',
                                          description:
                                            'A voice channel for hosting events with an audience',
                                          const: 13,
                                        },
                                        {
                                          title: 'GUILD_DIRECTORY',
                                          description:
                                            'The channel in a hub containing the listed servers',
                                          const: 14,
                                        },
                                        {
                                          title: 'GUILD_FORUM',
                                          description: 'Channel that can only contain threads',
                                          const: 15,
                                        },
                                      ],
                                      format: 'int32',
                                    },
                                    uniqueItems: true,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: 'integer',
                                            oneOf: [
                                              {
                                                title: 'DM',
                                                description: 'A direct message between users',
                                                const: 1,
                                              },
                                              {
                                                title: 'GROUP_DM',
                                                description:
                                                  'A direct message between multiple users',
                                                const: 3,
                                              },
                                              {
                                                title: 'GUILD_TEXT',
                                                description: 'A text channel within a server',
                                                const: 0,
                                              },
                                              {
                                                title: 'GUILD_VOICE',
                                                description: 'A voice channel within a server',
                                                const: 2,
                                              },
                                              {
                                                title: 'GUILD_CATEGORY',
                                                description:
                                                  'An organizational category that contains up to 50 channels',
                                                const: 4,
                                              },
                                              {
                                                title: 'GUILD_ANNOUNCEMENT',
                                                description:
                                                  'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                const: 5,
                                              },
                                              {
                                                title: 'ANNOUNCEMENT_THREAD',
                                                description:
                                                  'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                const: 10,
                                              },
                                              {
                                                title: 'PUBLIC_THREAD',
                                                description:
                                                  'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                const: 11,
                                              },
                                              {
                                                title: 'PRIVATE_THREAD',
                                                description:
                                                  'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                const: 12,
                                              },
                                              {
                                                title: 'GUILD_STAGE_VOICE',
                                                description:
                                                  'A voice channel for hosting events with an audience',
                                                const: 13,
                                              },
                                              {
                                                title: 'GUILD_DIRECTORY',
                                                description:
                                                  'The channel in a hub containing the listed servers',
                                                const: 14,
                                              },
                                              {
                                                title: 'GUILD_FORUM',
                                                description:
                                                  'Channel that can only contain threads',
                                                const: 15,
                                              },
                                            ],
                                            format: 'int32',
                                          }),
                                          v.union([
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [1],
                                                  description: 'A direct message between users',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(1),
                                              ),
                                              v.description('A direct message between users'),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [3],
                                                  description:
                                                    'A direct message between multiple users',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(3),
                                              ),
                                              v.description(
                                                'A direct message between multiple users',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [0],
                                                  description: 'A text channel within a server',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(0),
                                              ),
                                              v.description('A text channel within a server'),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [2],
                                                  description: 'A voice channel within a server',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(2),
                                              ),
                                              v.description('A voice channel within a server'),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [4],
                                                  description:
                                                    'An organizational category that contains up to 50 channels',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(4),
                                              ),
                                              v.description(
                                                'An organizational category that contains up to 50 channels',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [5],
                                                  description:
                                                    'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(5),
                                              ),
                                              v.description(
                                                'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [10],
                                                  description:
                                                    'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(10),
                                              ),
                                              v.description(
                                                'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [11],
                                                  description:
                                                    'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(11),
                                              ),
                                              v.description(
                                                'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [12],
                                                  description:
                                                    'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(12),
                                              ),
                                              v.description(
                                                'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [13],
                                                  description:
                                                    'A voice channel for hosting events with an audience',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(13),
                                              ),
                                              v.description(
                                                'A voice channel for hosting events with an audience',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [14],
                                                  description:
                                                    'The channel in a hub containing the listed servers',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(14),
                                              ),
                                              v.description(
                                                'The channel in a hub containing the listed servers',
                                              ),
                                            ),
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({
                                                  type: 'integer',
                                                  enum: [15],
                                                  description:
                                                    'Channel that can only contain threads',
                                                }),
                                                v.transform((input) => Number(input)),
                                                v.literal(15),
                                              ),
                                              v.description(
                                                'Channel that can only contain threads',
                                              ),
                                            ),
                                          ]),
                                        ),
                                      ),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(100),
                              ),
                              placeholder: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                              ),
                              min_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              max_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 1,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(1),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              required: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              default_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(
                                        v.union([
                                          RoleSelectDefaultValueSchema,
                                          UserSelectDefaultValueSchema,
                                        ]),
                                      ),
                                      v.maxLength(25),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(100),
                              ),
                              placeholder: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                              ),
                              min_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              max_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 1,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(1),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              required: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              default_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(RoleSelectDefaultValueSchema),
                                      v.maxLength(25),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(100),
                              ),
                              placeholder: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                              ),
                              min_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              max_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 1,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(1),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              required: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              options: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.object({
                                    label: v.pipe(
                                      v.string(),
                                      v.minCodePoints(1),
                                      v.maxCodePoints(100),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.minCodePoints(1),
                                      v.maxCodePoints(100),
                                    ),
                                    description: v.optional(
                                      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                                    ),
                                    default: v.optional(
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({ type: ['boolean', 'null'] }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    emoji: v.optional(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.union([
                                            v.pipe(
                                              v.unknown(),
                                              v.metadata({ type: 'null' }),
                                              v.transform((input) =>
                                                input === 'null' ? null : input,
                                              ),
                                              v.null(),
                                            ),
                                            v.object({
                                              id: v.optional(
                                                v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === 'null' ? null : input,
                                                  ),
                                                  v.nullable(
                                                    v.union([
                                                      v.pipe(
                                                        v.unknown(),
                                                        v.metadata({ type: 'null' }),
                                                        v.transform((input) =>
                                                          input === 'null' ? null : input,
                                                        ),
                                                        v.null(),
                                                      ),
                                                      SnowflakeTypeSchema,
                                                    ]),
                                                  ),
                                                ),
                                              ),
                                              name: v.pipe(v.string(), v.maxCodePoints(32)),
                                            }),
                                          ]),
                                        ),
                                      ),
                                    ),
                                  }),
                                ),
                                v.minLength(1),
                                v.maxLength(25),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              custom_id: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(100),
                              ),
                              placeholder: v.optional(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                              ),
                              min_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(0),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              max_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 1,
                                    maximum: 25,
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(1),
                                      v.maxValue(25),
                                    ),
                                  ),
                                ),
                              ),
                              disabled: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              required: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              default_values: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(UserSelectDefaultValueSchema),
                                      v.maxLength(25),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.minLength(1),
                        v.maxLength(5),
                      ),
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      accent_color: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, maximum: 16777215 }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 0, maximum: 16777215 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(0),
                              v.maxValue(16777215),
                            ),
                          ),
                        ),
                      ),
                      components: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.union([
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              components: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.union([
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.optional(
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(100),
                                          ),
                                        ),
                                      ),
                                      style: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            { title: 'PRIMARY', const: 1 },
                                            { title: 'SECONDARY', const: 2 },
                                            { title: 'SUCCESS', const: 3 },
                                            { title: 'DANGER', const: 4 },
                                            { title: 'LINK', const: 5 },
                                            { title: 'PREMIUM', const: 6 },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [1] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(1),
                                          ),
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [2] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(2),
                                          ),
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [3] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(3),
                                          ),
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [4] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(4),
                                          ),
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [5] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(5),
                                          ),
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', enum: [6] }),
                                            v.transform((input) => Number(input)),
                                            v.literal(6),
                                          ),
                                        ]),
                                      ),
                                      label: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      url: v.optional(
                                        v.nullable(
                                          v.pipe(v.string(), v.url(), v.maxCodePoints(512)),
                                        ),
                                      ),
                                      sku_id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.union([
                                              v.pipe(
                                                v.unknown(),
                                                v.metadata({ type: 'null' }),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.null(),
                                              ),
                                              SnowflakeTypeSchema,
                                            ]),
                                          ),
                                        ),
                                      ),
                                      emoji: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.union([
                                              v.pipe(
                                                v.unknown(),
                                                v.metadata({ type: 'null' }),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.null(),
                                              ),
                                              v.object({
                                                id: v.optional(
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === 'null' ? null : input,
                                                    ),
                                                    v.nullable(
                                                      v.union([
                                                        v.pipe(
                                                          v.unknown(),
                                                          v.metadata({ type: 'null' }),
                                                          v.transform((input) =>
                                                            input === 'null' ? null : input,
                                                          ),
                                                          v.null(),
                                                        ),
                                                        SnowflakeTypeSchema,
                                                      ]),
                                                    ),
                                                  ),
                                                ),
                                                name: v.pipe(v.string(), v.maxCodePoints(32)),
                                              }),
                                            ]),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.pipe(
                                        v.string(),
                                        v.minCodePoints(1),
                                        v.maxCodePoints(100),
                                      ),
                                      placeholder: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                                      ),
                                      min_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 0,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(0),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      max_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 1,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 1,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(1),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      required: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      default_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(ChannelSelectDefaultValueSchema),
                                              v.maxLength(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      channel_types: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['array', 'null'],
                                            items: {
                                              type: 'integer',
                                              oneOf: [
                                                {
                                                  title: 'DM',
                                                  description: 'A direct message between users',
                                                  const: 1,
                                                },
                                                {
                                                  title: 'GROUP_DM',
                                                  description:
                                                    'A direct message between multiple users',
                                                  const: 3,
                                                },
                                                {
                                                  title: 'GUILD_TEXT',
                                                  description: 'A text channel within a server',
                                                  const: 0,
                                                },
                                                {
                                                  title: 'GUILD_VOICE',
                                                  description: 'A voice channel within a server',
                                                  const: 2,
                                                },
                                                {
                                                  title: 'GUILD_CATEGORY',
                                                  description:
                                                    'An organizational category that contains up to 50 channels',
                                                  const: 4,
                                                },
                                                {
                                                  title: 'GUILD_ANNOUNCEMENT',
                                                  description:
                                                    'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                  const: 5,
                                                },
                                                {
                                                  title: 'ANNOUNCEMENT_THREAD',
                                                  description:
                                                    'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                  const: 10,
                                                },
                                                {
                                                  title: 'PUBLIC_THREAD',
                                                  description:
                                                    'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                  const: 11,
                                                },
                                                {
                                                  title: 'PRIVATE_THREAD',
                                                  description:
                                                    'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                  const: 12,
                                                },
                                                {
                                                  title: 'GUILD_STAGE_VOICE',
                                                  description:
                                                    'A voice channel for hosting events with an audience',
                                                  const: 13,
                                                },
                                                {
                                                  title: 'GUILD_DIRECTORY',
                                                  description:
                                                    'The channel in a hub containing the listed servers',
                                                  const: 14,
                                                },
                                                {
                                                  title: 'GUILD_FORUM',
                                                  description:
                                                    'Channel that can only contain threads',
                                                  const: 15,
                                                },
                                              ],
                                              format: 'int32',
                                            },
                                            uniqueItems: true,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.pipe(
                                                  v.unknown(),
                                                  v.metadata({
                                                    type: 'integer',
                                                    oneOf: [
                                                      {
                                                        title: 'DM',
                                                        description:
                                                          'A direct message between users',
                                                        const: 1,
                                                      },
                                                      {
                                                        title: 'GROUP_DM',
                                                        description:
                                                          'A direct message between multiple users',
                                                        const: 3,
                                                      },
                                                      {
                                                        title: 'GUILD_TEXT',
                                                        description:
                                                          'A text channel within a server',
                                                        const: 0,
                                                      },
                                                      {
                                                        title: 'GUILD_VOICE',
                                                        description:
                                                          'A voice channel within a server',
                                                        const: 2,
                                                      },
                                                      {
                                                        title: 'GUILD_CATEGORY',
                                                        description:
                                                          'An organizational category that contains up to 50 channels',
                                                        const: 4,
                                                      },
                                                      {
                                                        title: 'GUILD_ANNOUNCEMENT',
                                                        description:
                                                          'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                        const: 5,
                                                      },
                                                      {
                                                        title: 'ANNOUNCEMENT_THREAD',
                                                        description:
                                                          'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                        const: 10,
                                                      },
                                                      {
                                                        title: 'PUBLIC_THREAD',
                                                        description:
                                                          'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                        const: 11,
                                                      },
                                                      {
                                                        title: 'PRIVATE_THREAD',
                                                        description:
                                                          'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                        const: 12,
                                                      },
                                                      {
                                                        title: 'GUILD_STAGE_VOICE',
                                                        description:
                                                          'A voice channel for hosting events with an audience',
                                                        const: 13,
                                                      },
                                                      {
                                                        title: 'GUILD_DIRECTORY',
                                                        description:
                                                          'The channel in a hub containing the listed servers',
                                                        const: 14,
                                                      },
                                                      {
                                                        title: 'GUILD_FORUM',
                                                        description:
                                                          'Channel that can only contain threads',
                                                        const: 15,
                                                      },
                                                    ],
                                                    format: 'int32',
                                                  }),
                                                  v.union([
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [1],
                                                          description:
                                                            'A direct message between users',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(1),
                                                      ),
                                                      v.description(
                                                        'A direct message between users',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [3],
                                                          description:
                                                            'A direct message between multiple users',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(3),
                                                      ),
                                                      v.description(
                                                        'A direct message between multiple users',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [0],
                                                          description:
                                                            'A text channel within a server',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(0),
                                                      ),
                                                      v.description(
                                                        'A text channel within a server',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [2],
                                                          description:
                                                            'A voice channel within a server',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(2),
                                                      ),
                                                      v.description(
                                                        'A voice channel within a server',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [4],
                                                          description:
                                                            'An organizational category that contains up to 50 channels',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(4),
                                                      ),
                                                      v.description(
                                                        'An organizational category that contains up to 50 channels',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [5],
                                                          description:
                                                            'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(5),
                                                      ),
                                                      v.description(
                                                        'A channel that users can follow and crosspost into their own server (formerly news channels)',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [10],
                                                          description:
                                                            'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(10),
                                                      ),
                                                      v.description(
                                                        'A temporary sub-channel within a GUILD_ANNOUNCEMENT channel',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [11],
                                                          description:
                                                            'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(11),
                                                      ),
                                                      v.description(
                                                        'A temporary sub-channel within a GUILD_TEXT or GUILD_THREADS_ONLY channel type set',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [12],
                                                          description:
                                                            'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(12),
                                                      ),
                                                      v.description(
                                                        'A temporary sub-channel within a GUILD_TEXT channel that is only viewable by those invited and those with the MANAGE_THREADS permission',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [13],
                                                          description:
                                                            'A voice channel for hosting events with an audience',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(13),
                                                      ),
                                                      v.description(
                                                        'A voice channel for hosting events with an audience',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [14],
                                                          description:
                                                            'The channel in a hub containing the listed servers',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(14),
                                                      ),
                                                      v.description(
                                                        'The channel in a hub containing the listed servers',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({
                                                          type: 'integer',
                                                          enum: [15],
                                                          description:
                                                            'Channel that can only contain threads',
                                                        }),
                                                        v.transform((input) => Number(input)),
                                                        v.literal(15),
                                                      ),
                                                      v.description(
                                                        'Channel that can only contain threads',
                                                      ),
                                                    ),
                                                  ]),
                                                ),
                                              ),
                                              v.check(
                                                (input) => new Set(input).size === input.length,
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.pipe(
                                        v.string(),
                                        v.minCodePoints(1),
                                        v.maxCodePoints(100),
                                      ),
                                      placeholder: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                                      ),
                                      min_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 0,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(0),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      max_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 1,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 1,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(1),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      required: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      default_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.union([
                                                  RoleSelectDefaultValueSchema,
                                                  UserSelectDefaultValueSchema,
                                                ]),
                                              ),
                                              v.maxLength(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.pipe(
                                        v.string(),
                                        v.minCodePoints(1),
                                        v.maxCodePoints(100),
                                      ),
                                      placeholder: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                                      ),
                                      min_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 0,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(0),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      max_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 1,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 1,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(1),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      required: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      default_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(RoleSelectDefaultValueSchema),
                                              v.maxLength(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.pipe(
                                        v.string(),
                                        v.minCodePoints(1),
                                        v.maxCodePoints(100),
                                      ),
                                      placeholder: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                                      ),
                                      min_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 0,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(0),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      max_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 1,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 1,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(1),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      required: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      options: v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(
                                          v.object({
                                            label: v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(100),
                                            ),
                                            value: v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(100),
                                            ),
                                            description: v.optional(
                                              v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                                            ),
                                            default: v.optional(
                                              v.pipe(
                                                v.unknown(),
                                                v.metadata({ type: ['boolean', 'null'] }),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.nullable(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                    ),
                                                    v.transform((input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            ),
                                            emoji: v.optional(
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.nullable(
                                                  v.union([
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.metadata({ type: 'null' }),
                                                      v.transform((input) =>
                                                        input === 'null' ? null : input,
                                                      ),
                                                      v.null(),
                                                    ),
                                                    v.object({
                                                      id: v.optional(
                                                        v.pipe(
                                                          v.unknown(),
                                                          v.transform((input) =>
                                                            input === 'null' ? null : input,
                                                          ),
                                                          v.nullable(
                                                            v.union([
                                                              v.pipe(
                                                                v.unknown(),
                                                                v.metadata({ type: 'null' }),
                                                                v.transform((input) =>
                                                                  input === 'null' ? null : input,
                                                                ),
                                                                v.null(),
                                                              ),
                                                              SnowflakeTypeSchema,
                                                            ]),
                                                          ),
                                                        ),
                                                      ),
                                                      name: v.pipe(v.string(), v.maxCodePoints(32)),
                                                    }),
                                                  ]),
                                                ),
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.minLength(1),
                                        v.maxLength(25),
                                      ),
                                    }),
                                    v.object({
                                      type: v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'ACTION_ROW',
                                              description: 'Container for other components',
                                              const: 1,
                                            },
                                            {
                                              title: 'BUTTON',
                                              description: 'Button object',
                                              const: 2,
                                            },
                                            {
                                              title: 'STRING_SELECT',
                                              description:
                                                'Select menu for picking from defined text options',
                                              const: 3,
                                            },
                                            {
                                              title: 'TEXT_INPUT',
                                              description: 'Text input object',
                                              const: 4,
                                            },
                                            {
                                              title: 'USER_SELECT',
                                              description: 'Select menu for users',
                                              const: 5,
                                            },
                                            {
                                              title: 'ROLE_SELECT',
                                              description: 'Select menu for roles',
                                              const: 6,
                                            },
                                            {
                                              title: 'MENTIONABLE_SELECT',
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                              const: 7,
                                            },
                                            {
                                              title: 'CHANNEL_SELECT',
                                              description: 'Select menu for channels',
                                              const: 8,
                                            },
                                            {
                                              title: 'SECTION',
                                              description: 'Section component',
                                              const: 9,
                                            },
                                            {
                                              title: 'TEXT_DISPLAY',
                                              description: 'Text component',
                                              const: 10,
                                            },
                                            {
                                              title: 'THUMBNAIL',
                                              description: 'Thumbnail component',
                                              const: 11,
                                            },
                                            {
                                              title: 'MEDIA_GALLERY',
                                              description: 'Media gallery component',
                                              const: 12,
                                            },
                                            {
                                              title: 'FILE',
                                              description: 'File component',
                                              const: 13,
                                            },
                                            {
                                              title: 'SEPARATOR',
                                              description: 'Separator component',
                                              const: 14,
                                            },
                                            {
                                              title: 'CONTAINER',
                                              description: 'Container component',
                                              const: 17,
                                            },
                                            {
                                              title: 'LABEL',
                                              description: 'Label component',
                                              const: 18,
                                            },
                                            {
                                              title: 'FILE_UPLOAD',
                                              description: 'File upload component',
                                              const: 19,
                                            },
                                            {
                                              title: 'RADIO_GROUP',
                                              description: 'Radio group component',
                                              const: 21,
                                            },
                                            {
                                              title: 'CHECKBOX_GROUP',
                                              description: 'Checkbox group component',
                                              const: 22,
                                            },
                                            {
                                              title: 'CHECKBOX',
                                              description: 'Checkbox component',
                                              const: 23,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Container for other components',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Container for other components'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Button object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Button object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [3],
                                                description:
                                                  'Select menu for picking from defined text options',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(3),
                                            ),
                                            v.description(
                                              'Select menu for picking from defined text options',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [4],
                                                description: 'Text input object',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(4),
                                            ),
                                            v.description('Text input object'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [5],
                                                description: 'Select menu for users',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(5),
                                            ),
                                            v.description('Select menu for users'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [6],
                                                description: 'Select menu for roles',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(6),
                                            ),
                                            v.description('Select menu for roles'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [7],
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(7),
                                            ),
                                            v.description(
                                              'Select menu for mentionables (users and roles)',
                                            ),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [8],
                                                description: 'Select menu for channels',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(8),
                                            ),
                                            v.description('Select menu for channels'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [9],
                                                description: 'Section component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(9),
                                            ),
                                            v.description('Section component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [10],
                                                description: 'Text component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(10),
                                            ),
                                            v.description('Text component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [11],
                                                description: 'Thumbnail component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(11),
                                            ),
                                            v.description('Thumbnail component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [12],
                                                description: 'Media gallery component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(12),
                                            ),
                                            v.description('Media gallery component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [13],
                                                description: 'File component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(13),
                                            ),
                                            v.description('File component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [14],
                                                description: 'Separator component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(14),
                                            ),
                                            v.description('Separator component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [17],
                                                description: 'Container component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(17),
                                            ),
                                            v.description('Container component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [18],
                                                description: 'Label component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(18),
                                            ),
                                            v.description('Label component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [19],
                                                description: 'File upload component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(19),
                                            ),
                                            v.description('File upload component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [21],
                                                description: 'Radio group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(21),
                                            ),
                                            v.description('Radio group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [22],
                                                description: 'Checkbox group component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(22),
                                            ),
                                            v.description('Checkbox group component'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [23],
                                                description: 'Checkbox component',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(23),
                                            ),
                                            v.description('Checkbox component'),
                                          ),
                                        ]),
                                      ),
                                      id: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            format: 'int32',
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                format: 'int32',
                                                minimum: 0,
                                                maximum: 2147483647,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(-2147483648),
                                              v.maxValue(2147483647),
                                              v.minValue(0),
                                            ),
                                          ),
                                        ),
                                      ),
                                      custom_id: v.pipe(
                                        v.string(),
                                        v.minCodePoints(1),
                                        v.maxCodePoints(100),
                                      ),
                                      placeholder: v.optional(
                                        v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
                                      ),
                                      min_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 0,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 0,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(0),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      max_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({
                                            type: ['integer', 'null'],
                                            minimum: 1,
                                            maximum: 25,
                                          }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                minimum: 1,
                                                maximum: 25,
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                              v.minValue(1),
                                              v.maxValue(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                      disabled: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      required: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: ['boolean', 'null'] }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                      default_values: v.optional(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.nullable(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(UserSelectDefaultValueSchema),
                                              v.maxLength(25),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ]),
                                ),
                                v.minLength(1),
                                v.maxLength(5),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              spoiler: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                              file: UnfurledMediaRequestWithAttachmentReferenceRequiredSchema,
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              items: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.object({
                                    description: v.optional(
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.minCodePoints(1),
                                          v.maxCodePoints(1024),
                                        ),
                                      ),
                                    ),
                                    spoiler: v.optional(
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({ type: ['boolean', 'null'] }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    media: UnfurledMediaRequestSchema,
                                  }),
                                ),
                                v.minLength(1),
                                v.maxLength(10),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              components: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'array',
                                  items: {
                                    type: 'object',
                                    properties: {
                                      type: {
                                        type: 'integer',
                                        enum: [10],
                                        allOf: [
                                          {
                                            type: 'integer',
                                            oneOf: [
                                              {
                                                title: 'ACTION_ROW',
                                                description: 'Container for other components',
                                                const: 1,
                                              },
                                              {
                                                title: 'BUTTON',
                                                description: 'Button object',
                                                const: 2,
                                              },
                                              {
                                                title: 'STRING_SELECT',
                                                description:
                                                  'Select menu for picking from defined text options',
                                                const: 3,
                                              },
                                              {
                                                title: 'TEXT_INPUT',
                                                description: 'Text input object',
                                                const: 4,
                                              },
                                              {
                                                title: 'USER_SELECT',
                                                description: 'Select menu for users',
                                                const: 5,
                                              },
                                              {
                                                title: 'ROLE_SELECT',
                                                description: 'Select menu for roles',
                                                const: 6,
                                              },
                                              {
                                                title: 'MENTIONABLE_SELECT',
                                                description:
                                                  'Select menu for mentionables (users and roles)',
                                                const: 7,
                                              },
                                              {
                                                title: 'CHANNEL_SELECT',
                                                description: 'Select menu for channels',
                                                const: 8,
                                              },
                                              {
                                                title: 'SECTION',
                                                description: 'Section component',
                                                const: 9,
                                              },
                                              {
                                                title: 'TEXT_DISPLAY',
                                                description: 'Text component',
                                                const: 10,
                                              },
                                              {
                                                title: 'THUMBNAIL',
                                                description: 'Thumbnail component',
                                                const: 11,
                                              },
                                              {
                                                title: 'MEDIA_GALLERY',
                                                description: 'Media gallery component',
                                                const: 12,
                                              },
                                              {
                                                title: 'FILE',
                                                description: 'File component',
                                                const: 13,
                                              },
                                              {
                                                title: 'SEPARATOR',
                                                description: 'Separator component',
                                                const: 14,
                                              },
                                              {
                                                title: 'CONTAINER',
                                                description: 'Container component',
                                                const: 17,
                                              },
                                              {
                                                title: 'LABEL',
                                                description: 'Label component',
                                                const: 18,
                                              },
                                              {
                                                title: 'FILE_UPLOAD',
                                                description: 'File upload component',
                                                const: 19,
                                              },
                                              {
                                                title: 'RADIO_GROUP',
                                                description: 'Radio group component',
                                                const: 21,
                                              },
                                              {
                                                title: 'CHECKBOX_GROUP',
                                                description: 'Checkbox group component',
                                                const: 22,
                                              },
                                              {
                                                title: 'CHECKBOX',
                                                description: 'Checkbox component',
                                                const: 23,
                                              },
                                            ],
                                            format: 'int32',
                                          },
                                        ],
                                        format: 'int32',
                                      },
                                      id: {
                                        type: ['integer', 'null'],
                                        minimum: 0,
                                        format: 'int32',
                                      },
                                      content: { type: 'string', minLength: 1, maxLength: 4000 },
                                    },
                                    required: ['type', 'content'],
                                  },
                                  minItems: 1,
                                  maxItems: 3,
                                }),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.object({
                                    type: v.pipe(
                                      v.unknown(),
                                      v.metadata({
                                        type: 'integer',
                                        oneOf: [
                                          {
                                            title: 'ACTION_ROW',
                                            description: 'Container for other components',
                                            const: 1,
                                          },
                                          {
                                            title: 'BUTTON',
                                            description: 'Button object',
                                            const: 2,
                                          },
                                          {
                                            title: 'STRING_SELECT',
                                            description:
                                              'Select menu for picking from defined text options',
                                            const: 3,
                                          },
                                          {
                                            title: 'TEXT_INPUT',
                                            description: 'Text input object',
                                            const: 4,
                                          },
                                          {
                                            title: 'USER_SELECT',
                                            description: 'Select menu for users',
                                            const: 5,
                                          },
                                          {
                                            title: 'ROLE_SELECT',
                                            description: 'Select menu for roles',
                                            const: 6,
                                          },
                                          {
                                            title: 'MENTIONABLE_SELECT',
                                            description:
                                              'Select menu for mentionables (users and roles)',
                                            const: 7,
                                          },
                                          {
                                            title: 'CHANNEL_SELECT',
                                            description: 'Select menu for channels',
                                            const: 8,
                                          },
                                          {
                                            title: 'SECTION',
                                            description: 'Section component',
                                            const: 9,
                                          },
                                          {
                                            title: 'TEXT_DISPLAY',
                                            description: 'Text component',
                                            const: 10,
                                          },
                                          {
                                            title: 'THUMBNAIL',
                                            description: 'Thumbnail component',
                                            const: 11,
                                          },
                                          {
                                            title: 'MEDIA_GALLERY',
                                            description: 'Media gallery component',
                                            const: 12,
                                          },
                                          {
                                            title: 'FILE',
                                            description: 'File component',
                                            const: 13,
                                          },
                                          {
                                            title: 'SEPARATOR',
                                            description: 'Separator component',
                                            const: 14,
                                          },
                                          {
                                            title: 'CONTAINER',
                                            description: 'Container component',
                                            const: 17,
                                          },
                                          {
                                            title: 'LABEL',
                                            description: 'Label component',
                                            const: 18,
                                          },
                                          {
                                            title: 'FILE_UPLOAD',
                                            description: 'File upload component',
                                            const: 19,
                                          },
                                          {
                                            title: 'RADIO_GROUP',
                                            description: 'Radio group component',
                                            const: 21,
                                          },
                                          {
                                            title: 'CHECKBOX_GROUP',
                                            description: 'Checkbox group component',
                                            const: 22,
                                          },
                                          {
                                            title: 'CHECKBOX',
                                            description: 'Checkbox component',
                                            const: 23,
                                          },
                                        ],
                                        format: 'int32',
                                      }),
                                      v.union([
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [1],
                                              description: 'Container for other components',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(1),
                                          ),
                                          v.description('Container for other components'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [2],
                                              description: 'Button object',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(2),
                                          ),
                                          v.description('Button object'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [3],
                                              description:
                                                'Select menu for picking from defined text options',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(3),
                                          ),
                                          v.description(
                                            'Select menu for picking from defined text options',
                                          ),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [4],
                                              description: 'Text input object',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(4),
                                          ),
                                          v.description('Text input object'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [5],
                                              description: 'Select menu for users',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(5),
                                          ),
                                          v.description('Select menu for users'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [6],
                                              description: 'Select menu for roles',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(6),
                                          ),
                                          v.description('Select menu for roles'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [7],
                                              description:
                                                'Select menu for mentionables (users and roles)',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(7),
                                          ),
                                          v.description(
                                            'Select menu for mentionables (users and roles)',
                                          ),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [8],
                                              description: 'Select menu for channels',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(8),
                                          ),
                                          v.description('Select menu for channels'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [9],
                                              description: 'Section component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(9),
                                          ),
                                          v.description('Section component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [10],
                                              description: 'Text component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(10),
                                          ),
                                          v.description('Text component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [11],
                                              description: 'Thumbnail component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(11),
                                          ),
                                          v.description('Thumbnail component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [12],
                                              description: 'Media gallery component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(12),
                                          ),
                                          v.description('Media gallery component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [13],
                                              description: 'File component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(13),
                                          ),
                                          v.description('File component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [14],
                                              description: 'Separator component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(14),
                                          ),
                                          v.description('Separator component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [17],
                                              description: 'Container component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(17),
                                          ),
                                          v.description('Container component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [18],
                                              description: 'Label component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(18),
                                          ),
                                          v.description('Label component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [19],
                                              description: 'File upload component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(19),
                                          ),
                                          v.description('File upload component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [21],
                                              description: 'Radio group component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(21),
                                          ),
                                          v.description('Radio group component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [22],
                                              description: 'Checkbox group component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(22),
                                          ),
                                          v.description('Checkbox group component'),
                                        ),
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              enum: [23],
                                              description: 'Checkbox component',
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.literal(23),
                                          ),
                                          v.description('Checkbox component'),
                                        ),
                                      ]),
                                    ),
                                    id: v.optional(
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: ['integer', 'null'],
                                          minimum: 0,
                                          format: 'int32',
                                        }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({
                                              type: 'integer',
                                              format: 'int32',
                                              minimum: 0,
                                              maximum: 2147483647,
                                            }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                            v.minValue(-2147483648),
                                            v.maxValue(2147483647),
                                            v.minValue(0),
                                          ),
                                        ),
                                      ),
                                    ),
                                    content: v.pipe(
                                      v.string(),
                                      v.minCodePoints(1),
                                      v.maxCodePoints(4000),
                                    ),
                                  }),
                                ),
                                v.minLength(1),
                                v.maxLength(3),
                              ),
                              accessory: v.union([
                                v.object({
                                  type: v.pipe(
                                    v.unknown(),
                                    v.metadata({
                                      type: 'integer',
                                      oneOf: [
                                        {
                                          title: 'ACTION_ROW',
                                          description: 'Container for other components',
                                          const: 1,
                                        },
                                        { title: 'BUTTON', description: 'Button object', const: 2 },
                                        {
                                          title: 'STRING_SELECT',
                                          description:
                                            'Select menu for picking from defined text options',
                                          const: 3,
                                        },
                                        {
                                          title: 'TEXT_INPUT',
                                          description: 'Text input object',
                                          const: 4,
                                        },
                                        {
                                          title: 'USER_SELECT',
                                          description: 'Select menu for users',
                                          const: 5,
                                        },
                                        {
                                          title: 'ROLE_SELECT',
                                          description: 'Select menu for roles',
                                          const: 6,
                                        },
                                        {
                                          title: 'MENTIONABLE_SELECT',
                                          description:
                                            'Select menu for mentionables (users and roles)',
                                          const: 7,
                                        },
                                        {
                                          title: 'CHANNEL_SELECT',
                                          description: 'Select menu for channels',
                                          const: 8,
                                        },
                                        {
                                          title: 'SECTION',
                                          description: 'Section component',
                                          const: 9,
                                        },
                                        {
                                          title: 'TEXT_DISPLAY',
                                          description: 'Text component',
                                          const: 10,
                                        },
                                        {
                                          title: 'THUMBNAIL',
                                          description: 'Thumbnail component',
                                          const: 11,
                                        },
                                        {
                                          title: 'MEDIA_GALLERY',
                                          description: 'Media gallery component',
                                          const: 12,
                                        },
                                        { title: 'FILE', description: 'File component', const: 13 },
                                        {
                                          title: 'SEPARATOR',
                                          description: 'Separator component',
                                          const: 14,
                                        },
                                        {
                                          title: 'CONTAINER',
                                          description: 'Container component',
                                          const: 17,
                                        },
                                        {
                                          title: 'LABEL',
                                          description: 'Label component',
                                          const: 18,
                                        },
                                        {
                                          title: 'FILE_UPLOAD',
                                          description: 'File upload component',
                                          const: 19,
                                        },
                                        {
                                          title: 'RADIO_GROUP',
                                          description: 'Radio group component',
                                          const: 21,
                                        },
                                        {
                                          title: 'CHECKBOX_GROUP',
                                          description: 'Checkbox group component',
                                          const: 22,
                                        },
                                        {
                                          title: 'CHECKBOX',
                                          description: 'Checkbox component',
                                          const: 23,
                                        },
                                      ],
                                      format: 'int32',
                                    }),
                                    v.union([
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [1],
                                            description: 'Container for other components',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(1),
                                        ),
                                        v.description('Container for other components'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [2],
                                            description: 'Button object',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(2),
                                        ),
                                        v.description('Button object'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [3],
                                            description:
                                              'Select menu for picking from defined text options',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(3),
                                        ),
                                        v.description(
                                          'Select menu for picking from defined text options',
                                        ),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [4],
                                            description: 'Text input object',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(4),
                                        ),
                                        v.description('Text input object'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [5],
                                            description: 'Select menu for users',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(5),
                                        ),
                                        v.description('Select menu for users'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [6],
                                            description: 'Select menu for roles',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(6),
                                        ),
                                        v.description('Select menu for roles'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [7],
                                            description:
                                              'Select menu for mentionables (users and roles)',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(7),
                                        ),
                                        v.description(
                                          'Select menu for mentionables (users and roles)',
                                        ),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [8],
                                            description: 'Select menu for channels',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(8),
                                        ),
                                        v.description('Select menu for channels'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [9],
                                            description: 'Section component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(9),
                                        ),
                                        v.description('Section component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [10],
                                            description: 'Text component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(10),
                                        ),
                                        v.description('Text component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [11],
                                            description: 'Thumbnail component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(11),
                                        ),
                                        v.description('Thumbnail component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [12],
                                            description: 'Media gallery component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(12),
                                        ),
                                        v.description('Media gallery component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [13],
                                            description: 'File component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(13),
                                        ),
                                        v.description('File component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [14],
                                            description: 'Separator component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(14),
                                        ),
                                        v.description('Separator component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [17],
                                            description: 'Container component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(17),
                                        ),
                                        v.description('Container component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [18],
                                            description: 'Label component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(18),
                                        ),
                                        v.description('Label component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [19],
                                            description: 'File upload component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(19),
                                        ),
                                        v.description('File upload component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [21],
                                            description: 'Radio group component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(21),
                                        ),
                                        v.description('Radio group component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [22],
                                            description: 'Checkbox group component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(22),
                                        ),
                                        v.description('Checkbox group component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [23],
                                            description: 'Checkbox component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(23),
                                        ),
                                        v.description('Checkbox component'),
                                      ),
                                    ]),
                                  ),
                                  id: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.metadata({
                                        type: ['integer', 'null'],
                                        minimum: 0,
                                        format: 'int32',
                                      }),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            format: 'int32',
                                            minimum: 0,
                                            maximum: 2147483647,
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.safeInteger(),
                                          v.minValue(-2147483648),
                                          v.maxValue(2147483647),
                                          v.minValue(0),
                                        ),
                                      ),
                                    ),
                                  ),
                                  custom_id: v.optional(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    ),
                                  ),
                                  style: v.pipe(
                                    v.unknown(),
                                    v.metadata({
                                      type: 'integer',
                                      oneOf: [
                                        { title: 'PRIMARY', const: 1 },
                                        { title: 'SECONDARY', const: 2 },
                                        { title: 'SUCCESS', const: 3 },
                                        { title: 'DANGER', const: 4 },
                                        { title: 'LINK', const: 5 },
                                        { title: 'PREMIUM', const: 6 },
                                      ],
                                      format: 'int32',
                                    }),
                                    v.union([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [1] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(1),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [2] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(2),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [3] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(3),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [4] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(4),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [5] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(5),
                                      ),
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer', enum: [6] }),
                                        v.transform((input) => Number(input)),
                                        v.literal(6),
                                      ),
                                    ]),
                                  ),
                                  label: v.optional(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
                                  ),
                                  disabled: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.metadata({ type: ['boolean', 'null'] }),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  url: v.optional(
                                    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(512))),
                                  ),
                                  sku_id: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.union([
                                          v.pipe(
                                            v.unknown(),
                                            v.metadata({ type: 'null' }),
                                            v.transform((input) =>
                                              input === 'null' ? null : input,
                                            ),
                                            v.null(),
                                          ),
                                          SnowflakeTypeSchema,
                                        ]),
                                      ),
                                    ),
                                  ),
                                  emoji: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.union([
                                          v.pipe(
                                            v.unknown(),
                                            v.metadata({ type: 'null' }),
                                            v.transform((input) =>
                                              input === 'null' ? null : input,
                                            ),
                                            v.null(),
                                          ),
                                          v.object({
                                            id: v.optional(
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.nullable(
                                                  v.union([
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.metadata({ type: 'null' }),
                                                      v.transform((input) =>
                                                        input === 'null' ? null : input,
                                                      ),
                                                      v.null(),
                                                    ),
                                                    SnowflakeTypeSchema,
                                                  ]),
                                                ),
                                              ),
                                            ),
                                            name: v.pipe(v.string(), v.maxCodePoints(32)),
                                          }),
                                        ]),
                                      ),
                                    ),
                                  ),
                                }),
                                v.object({
                                  type: v.pipe(
                                    v.unknown(),
                                    v.metadata({
                                      type: 'integer',
                                      oneOf: [
                                        {
                                          title: 'ACTION_ROW',
                                          description: 'Container for other components',
                                          const: 1,
                                        },
                                        { title: 'BUTTON', description: 'Button object', const: 2 },
                                        {
                                          title: 'STRING_SELECT',
                                          description:
                                            'Select menu for picking from defined text options',
                                          const: 3,
                                        },
                                        {
                                          title: 'TEXT_INPUT',
                                          description: 'Text input object',
                                          const: 4,
                                        },
                                        {
                                          title: 'USER_SELECT',
                                          description: 'Select menu for users',
                                          const: 5,
                                        },
                                        {
                                          title: 'ROLE_SELECT',
                                          description: 'Select menu for roles',
                                          const: 6,
                                        },
                                        {
                                          title: 'MENTIONABLE_SELECT',
                                          description:
                                            'Select menu for mentionables (users and roles)',
                                          const: 7,
                                        },
                                        {
                                          title: 'CHANNEL_SELECT',
                                          description: 'Select menu for channels',
                                          const: 8,
                                        },
                                        {
                                          title: 'SECTION',
                                          description: 'Section component',
                                          const: 9,
                                        },
                                        {
                                          title: 'TEXT_DISPLAY',
                                          description: 'Text component',
                                          const: 10,
                                        },
                                        {
                                          title: 'THUMBNAIL',
                                          description: 'Thumbnail component',
                                          const: 11,
                                        },
                                        {
                                          title: 'MEDIA_GALLERY',
                                          description: 'Media gallery component',
                                          const: 12,
                                        },
                                        { title: 'FILE', description: 'File component', const: 13 },
                                        {
                                          title: 'SEPARATOR',
                                          description: 'Separator component',
                                          const: 14,
                                        },
                                        {
                                          title: 'CONTAINER',
                                          description: 'Container component',
                                          const: 17,
                                        },
                                        {
                                          title: 'LABEL',
                                          description: 'Label component',
                                          const: 18,
                                        },
                                        {
                                          title: 'FILE_UPLOAD',
                                          description: 'File upload component',
                                          const: 19,
                                        },
                                        {
                                          title: 'RADIO_GROUP',
                                          description: 'Radio group component',
                                          const: 21,
                                        },
                                        {
                                          title: 'CHECKBOX_GROUP',
                                          description: 'Checkbox group component',
                                          const: 22,
                                        },
                                        {
                                          title: 'CHECKBOX',
                                          description: 'Checkbox component',
                                          const: 23,
                                        },
                                      ],
                                      format: 'int32',
                                    }),
                                    v.union([
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [1],
                                            description: 'Container for other components',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(1),
                                        ),
                                        v.description('Container for other components'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [2],
                                            description: 'Button object',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(2),
                                        ),
                                        v.description('Button object'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [3],
                                            description:
                                              'Select menu for picking from defined text options',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(3),
                                        ),
                                        v.description(
                                          'Select menu for picking from defined text options',
                                        ),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [4],
                                            description: 'Text input object',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(4),
                                        ),
                                        v.description('Text input object'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [5],
                                            description: 'Select menu for users',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(5),
                                        ),
                                        v.description('Select menu for users'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [6],
                                            description: 'Select menu for roles',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(6),
                                        ),
                                        v.description('Select menu for roles'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [7],
                                            description:
                                              'Select menu for mentionables (users and roles)',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(7),
                                        ),
                                        v.description(
                                          'Select menu for mentionables (users and roles)',
                                        ),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [8],
                                            description: 'Select menu for channels',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(8),
                                        ),
                                        v.description('Select menu for channels'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [9],
                                            description: 'Section component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(9),
                                        ),
                                        v.description('Section component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [10],
                                            description: 'Text component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(10),
                                        ),
                                        v.description('Text component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [11],
                                            description: 'Thumbnail component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(11),
                                        ),
                                        v.description('Thumbnail component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [12],
                                            description: 'Media gallery component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(12),
                                        ),
                                        v.description('Media gallery component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [13],
                                            description: 'File component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(13),
                                        ),
                                        v.description('File component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [14],
                                            description: 'Separator component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(14),
                                        ),
                                        v.description('Separator component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [17],
                                            description: 'Container component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(17),
                                        ),
                                        v.description('Container component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [18],
                                            description: 'Label component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(18),
                                        ),
                                        v.description('Label component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [19],
                                            description: 'File upload component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(19),
                                        ),
                                        v.description('File upload component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [21],
                                            description: 'Radio group component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(21),
                                        ),
                                        v.description('Radio group component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [22],
                                            description: 'Checkbox group component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(22),
                                        ),
                                        v.description('Checkbox group component'),
                                      ),
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            enum: [23],
                                            description: 'Checkbox component',
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.literal(23),
                                        ),
                                        v.description('Checkbox component'),
                                      ),
                                    ]),
                                  ),
                                  id: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.metadata({
                                        type: ['integer', 'null'],
                                        minimum: 0,
                                        format: 'int32',
                                      }),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            format: 'int32',
                                            minimum: 0,
                                            maximum: 2147483647,
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.safeInteger(),
                                          v.minValue(-2147483648),
                                          v.maxValue(2147483647),
                                          v.minValue(0),
                                        ),
                                      ),
                                    ),
                                  ),
                                  description: v.optional(
                                    v.nullable(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
                                    ),
                                  ),
                                  spoiler: v.optional(
                                    v.pipe(
                                      v.unknown(),
                                      v.metadata({ type: ['boolean', 'null'] }),
                                      v.transform((input) => (input === 'null' ? null : input)),
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  media: UnfurledMediaRequestSchema,
                                }),
                              ]),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              spacing: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    oneOf: [
                                      { type: 'null' },
                                      {
                                        type: 'integer',
                                        oneOf: [
                                          {
                                            title: 'SMALL',
                                            description: 'Small spacing',
                                            const: 1,
                                          },
                                          {
                                            title: 'LARGE',
                                            description: 'Large spacing',
                                            const: 2,
                                          },
                                        ],
                                        format: 'int32',
                                      },
                                    ],
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.union([
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({ type: 'null' }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.null(),
                                      ),
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: 'integer',
                                          oneOf: [
                                            {
                                              title: 'SMALL',
                                              description: 'Small spacing',
                                              const: 1,
                                            },
                                            {
                                              title: 'LARGE',
                                              description: 'Large spacing',
                                              const: 2,
                                            },
                                          ],
                                          format: 'int32',
                                        }),
                                        v.union([
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [1],
                                                description: 'Small spacing',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(1),
                                            ),
                                            v.description('Small spacing'),
                                          ),
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({
                                                type: 'integer',
                                                enum: [2],
                                                description: 'Large spacing',
                                              }),
                                              v.transform((input) => Number(input)),
                                              v.literal(2),
                                            ),
                                            v.description('Large spacing'),
                                          ),
                                        ]),
                                      ),
                                    ]),
                                  ),
                                ),
                              ),
                              divider: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: ['boolean', 'null'] }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            v.object({
                              type: v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    {
                                      title: 'ACTION_ROW',
                                      description: 'Container for other components',
                                      const: 1,
                                    },
                                    { title: 'BUTTON', description: 'Button object', const: 2 },
                                    {
                                      title: 'STRING_SELECT',
                                      description:
                                        'Select menu for picking from defined text options',
                                      const: 3,
                                    },
                                    {
                                      title: 'TEXT_INPUT',
                                      description: 'Text input object',
                                      const: 4,
                                    },
                                    {
                                      title: 'USER_SELECT',
                                      description: 'Select menu for users',
                                      const: 5,
                                    },
                                    {
                                      title: 'ROLE_SELECT',
                                      description: 'Select menu for roles',
                                      const: 6,
                                    },
                                    {
                                      title: 'MENTIONABLE_SELECT',
                                      description: 'Select menu for mentionables (users and roles)',
                                      const: 7,
                                    },
                                    {
                                      title: 'CHANNEL_SELECT',
                                      description: 'Select menu for channels',
                                      const: 8,
                                    },
                                    {
                                      title: 'SECTION',
                                      description: 'Section component',
                                      const: 9,
                                    },
                                    {
                                      title: 'TEXT_DISPLAY',
                                      description: 'Text component',
                                      const: 10,
                                    },
                                    {
                                      title: 'THUMBNAIL',
                                      description: 'Thumbnail component',
                                      const: 11,
                                    },
                                    {
                                      title: 'MEDIA_GALLERY',
                                      description: 'Media gallery component',
                                      const: 12,
                                    },
                                    { title: 'FILE', description: 'File component', const: 13 },
                                    {
                                      title: 'SEPARATOR',
                                      description: 'Separator component',
                                      const: 14,
                                    },
                                    {
                                      title: 'CONTAINER',
                                      description: 'Container component',
                                      const: 17,
                                    },
                                    { title: 'LABEL', description: 'Label component', const: 18 },
                                    {
                                      title: 'FILE_UPLOAD',
                                      description: 'File upload component',
                                      const: 19,
                                    },
                                    {
                                      title: 'RADIO_GROUP',
                                      description: 'Radio group component',
                                      const: 21,
                                    },
                                    {
                                      title: 'CHECKBOX_GROUP',
                                      description: 'Checkbox group component',
                                      const: 22,
                                    },
                                    {
                                      title: 'CHECKBOX',
                                      description: 'Checkbox component',
                                      const: 23,
                                    },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Container for other components',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Container for other components'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Button object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Button object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [3],
                                        description:
                                          'Select menu for picking from defined text options',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(3),
                                    ),
                                    v.description(
                                      'Select menu for picking from defined text options',
                                    ),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [4],
                                        description: 'Text input object',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(4),
                                    ),
                                    v.description('Text input object'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [5],
                                        description: 'Select menu for users',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(5),
                                    ),
                                    v.description('Select menu for users'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [6],
                                        description: 'Select menu for roles',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(6),
                                    ),
                                    v.description('Select menu for roles'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [7],
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(7),
                                    ),
                                    v.description('Select menu for mentionables (users and roles)'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [8],
                                        description: 'Select menu for channels',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(8),
                                    ),
                                    v.description('Select menu for channels'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [9],
                                        description: 'Section component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(9),
                                    ),
                                    v.description('Section component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [10],
                                        description: 'Text component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(10),
                                    ),
                                    v.description('Text component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [11],
                                        description: 'Thumbnail component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(11),
                                    ),
                                    v.description('Thumbnail component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [12],
                                        description: 'Media gallery component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(12),
                                    ),
                                    v.description('Media gallery component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [13],
                                        description: 'File component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(13),
                                    ),
                                    v.description('File component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [14],
                                        description: 'Separator component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(14),
                                    ),
                                    v.description('Separator component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [17],
                                        description: 'Container component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(17),
                                    ),
                                    v.description('Container component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [18],
                                        description: 'Label component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(18),
                                    ),
                                    v.description('Label component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [19],
                                        description: 'File upload component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(19),
                                    ),
                                    v.description('File upload component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [21],
                                        description: 'Radio group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(21),
                                    ),
                                    v.description('Radio group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [22],
                                        description: 'Checkbox group component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(22),
                                    ),
                                    v.description('Checkbox group component'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [23],
                                        description: 'Checkbox component',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(23),
                                    ),
                                    v.description('Checkbox component'),
                                  ),
                                ]),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({
                                    type: ['integer', 'null'],
                                    minimum: 0,
                                    format: 'int32',
                                  }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        format: 'int32',
                                        minimum: 0,
                                        maximum: 2147483647,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                      v.minValue(0),
                                    ),
                                  ),
                                ),
                              ),
                              content: v.pipe(
                                v.string(),
                                v.minCodePoints(1),
                                v.maxCodePoints(4000),
                              ),
                            }),
                          ]),
                        ),
                        v.minLength(1),
                        v.maxLength(40),
                      ),
                      spoiler: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['boolean', 'null'] }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                      ),
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      spoiler: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['boolean', 'null'] }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                      ),
                      file: UnfurledMediaRequestWithAttachmentReferenceRequiredSchema,
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      items: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            description: v.optional(
                              v.nullable(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
                              ),
                            ),
                            spoiler: v.optional(
                              v.pipe(
                                v.unknown(),
                                v.metadata({ type: ['boolean', 'null'] }),
                                v.transform((input) => (input === 'null' ? null : input)),
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            media: UnfurledMediaRequestSchema,
                          }),
                        ),
                        v.minLength(1),
                        v.maxLength(10),
                      ),
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      components: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              type: {
                                type: 'integer',
                                enum: [10],
                                allOf: [
                                  {
                                    type: 'integer',
                                    oneOf: [
                                      {
                                        title: 'ACTION_ROW',
                                        description: 'Container for other components',
                                        const: 1,
                                      },
                                      { title: 'BUTTON', description: 'Button object', const: 2 },
                                      {
                                        title: 'STRING_SELECT',
                                        description:
                                          'Select menu for picking from defined text options',
                                        const: 3,
                                      },
                                      {
                                        title: 'TEXT_INPUT',
                                        description: 'Text input object',
                                        const: 4,
                                      },
                                      {
                                        title: 'USER_SELECT',
                                        description: 'Select menu for users',
                                        const: 5,
                                      },
                                      {
                                        title: 'ROLE_SELECT',
                                        description: 'Select menu for roles',
                                        const: 6,
                                      },
                                      {
                                        title: 'MENTIONABLE_SELECT',
                                        description:
                                          'Select menu for mentionables (users and roles)',
                                        const: 7,
                                      },
                                      {
                                        title: 'CHANNEL_SELECT',
                                        description: 'Select menu for channels',
                                        const: 8,
                                      },
                                      {
                                        title: 'SECTION',
                                        description: 'Section component',
                                        const: 9,
                                      },
                                      {
                                        title: 'TEXT_DISPLAY',
                                        description: 'Text component',
                                        const: 10,
                                      },
                                      {
                                        title: 'THUMBNAIL',
                                        description: 'Thumbnail component',
                                        const: 11,
                                      },
                                      {
                                        title: 'MEDIA_GALLERY',
                                        description: 'Media gallery component',
                                        const: 12,
                                      },
                                      { title: 'FILE', description: 'File component', const: 13 },
                                      {
                                        title: 'SEPARATOR',
                                        description: 'Separator component',
                                        const: 14,
                                      },
                                      {
                                        title: 'CONTAINER',
                                        description: 'Container component',
                                        const: 17,
                                      },
                                      { title: 'LABEL', description: 'Label component', const: 18 },
                                      {
                                        title: 'FILE_UPLOAD',
                                        description: 'File upload component',
                                        const: 19,
                                      },
                                      {
                                        title: 'RADIO_GROUP',
                                        description: 'Radio group component',
                                        const: 21,
                                      },
                                      {
                                        title: 'CHECKBOX_GROUP',
                                        description: 'Checkbox group component',
                                        const: 22,
                                      },
                                      {
                                        title: 'CHECKBOX',
                                        description: 'Checkbox component',
                                        const: 23,
                                      },
                                    ],
                                    format: 'int32',
                                  },
                                ],
                                format: 'int32',
                              },
                              id: { type: ['integer', 'null'], minimum: 0, format: 'int32' },
                              content: { type: 'string', minLength: 1, maxLength: 4000 },
                            },
                            required: ['type', 'content'],
                          },
                          minItems: 1,
                          maxItems: 3,
                        }),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.object({
                            type: v.pipe(
                              v.unknown(),
                              v.metadata({
                                type: 'integer',
                                oneOf: [
                                  {
                                    title: 'ACTION_ROW',
                                    description: 'Container for other components',
                                    const: 1,
                                  },
                                  { title: 'BUTTON', description: 'Button object', const: 2 },
                                  {
                                    title: 'STRING_SELECT',
                                    description:
                                      'Select menu for picking from defined text options',
                                    const: 3,
                                  },
                                  {
                                    title: 'TEXT_INPUT',
                                    description: 'Text input object',
                                    const: 4,
                                  },
                                  {
                                    title: 'USER_SELECT',
                                    description: 'Select menu for users',
                                    const: 5,
                                  },
                                  {
                                    title: 'ROLE_SELECT',
                                    description: 'Select menu for roles',
                                    const: 6,
                                  },
                                  {
                                    title: 'MENTIONABLE_SELECT',
                                    description: 'Select menu for mentionables (users and roles)',
                                    const: 7,
                                  },
                                  {
                                    title: 'CHANNEL_SELECT',
                                    description: 'Select menu for channels',
                                    const: 8,
                                  },
                                  { title: 'SECTION', description: 'Section component', const: 9 },
                                  {
                                    title: 'TEXT_DISPLAY',
                                    description: 'Text component',
                                    const: 10,
                                  },
                                  {
                                    title: 'THUMBNAIL',
                                    description: 'Thumbnail component',
                                    const: 11,
                                  },
                                  {
                                    title: 'MEDIA_GALLERY',
                                    description: 'Media gallery component',
                                    const: 12,
                                  },
                                  { title: 'FILE', description: 'File component', const: 13 },
                                  {
                                    title: 'SEPARATOR',
                                    description: 'Separator component',
                                    const: 14,
                                  },
                                  {
                                    title: 'CONTAINER',
                                    description: 'Container component',
                                    const: 17,
                                  },
                                  { title: 'LABEL', description: 'Label component', const: 18 },
                                  {
                                    title: 'FILE_UPLOAD',
                                    description: 'File upload component',
                                    const: 19,
                                  },
                                  {
                                    title: 'RADIO_GROUP',
                                    description: 'Radio group component',
                                    const: 21,
                                  },
                                  {
                                    title: 'CHECKBOX_GROUP',
                                    description: 'Checkbox group component',
                                    const: 22,
                                  },
                                  {
                                    title: 'CHECKBOX',
                                    description: 'Checkbox component',
                                    const: 23,
                                  },
                                ],
                                format: 'int32',
                              }),
                              v.union([
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [1],
                                      description: 'Container for other components',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(1),
                                  ),
                                  v.description('Container for other components'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [2],
                                      description: 'Button object',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(2),
                                  ),
                                  v.description('Button object'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [3],
                                      description:
                                        'Select menu for picking from defined text options',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(3),
                                  ),
                                  v.description(
                                    'Select menu for picking from defined text options',
                                  ),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [4],
                                      description: 'Text input object',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(4),
                                  ),
                                  v.description('Text input object'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [5],
                                      description: 'Select menu for users',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(5),
                                  ),
                                  v.description('Select menu for users'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [6],
                                      description: 'Select menu for roles',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(6),
                                  ),
                                  v.description('Select menu for roles'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [7],
                                      description: 'Select menu for mentionables (users and roles)',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(7),
                                  ),
                                  v.description('Select menu for mentionables (users and roles)'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [8],
                                      description: 'Select menu for channels',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(8),
                                  ),
                                  v.description('Select menu for channels'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [9],
                                      description: 'Section component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(9),
                                  ),
                                  v.description('Section component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [10],
                                      description: 'Text component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(10),
                                  ),
                                  v.description('Text component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [11],
                                      description: 'Thumbnail component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(11),
                                  ),
                                  v.description('Thumbnail component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [12],
                                      description: 'Media gallery component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(12),
                                  ),
                                  v.description('Media gallery component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [13],
                                      description: 'File component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(13),
                                  ),
                                  v.description('File component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [14],
                                      description: 'Separator component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(14),
                                  ),
                                  v.description('Separator component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [17],
                                      description: 'Container component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(17),
                                  ),
                                  v.description('Container component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [18],
                                      description: 'Label component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(18),
                                  ),
                                  v.description('Label component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [19],
                                      description: 'File upload component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(19),
                                  ),
                                  v.description('File upload component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [21],
                                      description: 'Radio group component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(21),
                                  ),
                                  v.description('Radio group component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [22],
                                      description: 'Checkbox group component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(22),
                                  ),
                                  v.description('Checkbox group component'),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [23],
                                      description: 'Checkbox component',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(23),
                                  ),
                                  v.description('Checkbox component'),
                                ),
                              ]),
                            ),
                            id: v.optional(
                              v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: ['integer', 'null'],
                                  minimum: 0,
                                  format: 'int32',
                                }),
                                v.transform((input) => (input === 'null' ? null : input)),
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      format: 'int32',
                                      minimum: 0,
                                      maximum: 2147483647,
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                    v.minValue(0),
                                  ),
                                ),
                              ),
                            ),
                            content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                          }),
                        ),
                        v.minLength(1),
                        v.maxLength(3),
                      ),
                      accessory: v.union([
                        v.object({
                          type: v.pipe(
                            v.unknown(),
                            v.metadata({
                              type: 'integer',
                              oneOf: [
                                {
                                  title: 'ACTION_ROW',
                                  description: 'Container for other components',
                                  const: 1,
                                },
                                { title: 'BUTTON', description: 'Button object', const: 2 },
                                {
                                  title: 'STRING_SELECT',
                                  description: 'Select menu for picking from defined text options',
                                  const: 3,
                                },
                                { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                                {
                                  title: 'USER_SELECT',
                                  description: 'Select menu for users',
                                  const: 5,
                                },
                                {
                                  title: 'ROLE_SELECT',
                                  description: 'Select menu for roles',
                                  const: 6,
                                },
                                {
                                  title: 'MENTIONABLE_SELECT',
                                  description: 'Select menu for mentionables (users and roles)',
                                  const: 7,
                                },
                                {
                                  title: 'CHANNEL_SELECT',
                                  description: 'Select menu for channels',
                                  const: 8,
                                },
                                { title: 'SECTION', description: 'Section component', const: 9 },
                                { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                                {
                                  title: 'THUMBNAIL',
                                  description: 'Thumbnail component',
                                  const: 11,
                                },
                                {
                                  title: 'MEDIA_GALLERY',
                                  description: 'Media gallery component',
                                  const: 12,
                                },
                                { title: 'FILE', description: 'File component', const: 13 },
                                {
                                  title: 'SEPARATOR',
                                  description: 'Separator component',
                                  const: 14,
                                },
                                {
                                  title: 'CONTAINER',
                                  description: 'Container component',
                                  const: 17,
                                },
                                { title: 'LABEL', description: 'Label component', const: 18 },
                                {
                                  title: 'FILE_UPLOAD',
                                  description: 'File upload component',
                                  const: 19,
                                },
                                {
                                  title: 'RADIO_GROUP',
                                  description: 'Radio group component',
                                  const: 21,
                                },
                                {
                                  title: 'CHECKBOX_GROUP',
                                  description: 'Checkbox group component',
                                  const: 22,
                                },
                                { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                              ],
                              format: 'int32',
                            }),
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [1],
                                    description: 'Container for other components',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(1),
                                ),
                                v.description('Container for other components'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [2],
                                    description: 'Button object',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(2),
                                ),
                                v.description('Button object'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [3],
                                    description:
                                      'Select menu for picking from defined text options',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(3),
                                ),
                                v.description('Select menu for picking from defined text options'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [4],
                                    description: 'Text input object',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(4),
                                ),
                                v.description('Text input object'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [5],
                                    description: 'Select menu for users',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(5),
                                ),
                                v.description('Select menu for users'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [6],
                                    description: 'Select menu for roles',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(6),
                                ),
                                v.description('Select menu for roles'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [7],
                                    description: 'Select menu for mentionables (users and roles)',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(7),
                                ),
                                v.description('Select menu for mentionables (users and roles)'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [8],
                                    description: 'Select menu for channels',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(8),
                                ),
                                v.description('Select menu for channels'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [9],
                                    description: 'Section component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(9),
                                ),
                                v.description('Section component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [10],
                                    description: 'Text component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(10),
                                ),
                                v.description('Text component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [11],
                                    description: 'Thumbnail component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(11),
                                ),
                                v.description('Thumbnail component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [12],
                                    description: 'Media gallery component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(12),
                                ),
                                v.description('Media gallery component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [13],
                                    description: 'File component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(13),
                                ),
                                v.description('File component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [14],
                                    description: 'Separator component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(14),
                                ),
                                v.description('Separator component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [17],
                                    description: 'Container component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(17),
                                ),
                                v.description('Container component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [18],
                                    description: 'Label component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(18),
                                ),
                                v.description('Label component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [19],
                                    description: 'File upload component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(19),
                                ),
                                v.description('File upload component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [21],
                                    description: 'Radio group component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(21),
                                ),
                                v.description('Radio group component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [22],
                                    description: 'Checkbox group component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(22),
                                ),
                                v.description('Checkbox group component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [23],
                                    description: 'Checkbox component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(23),
                                ),
                                v.description('Checkbox component'),
                              ),
                            ]),
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.metadata({
                                type: ['integer', 'null'],
                                minimum: 0,
                                format: 'int32',
                              }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    format: 'int32',
                                    minimum: 0,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                          ),
                          custom_id: v.optional(
                            v.nullable(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                            ),
                          ),
                          style: v.pipe(
                            v.unknown(),
                            v.metadata({
                              type: 'integer',
                              oneOf: [
                                { title: 'PRIMARY', const: 1 },
                                { title: 'SECONDARY', const: 2 },
                                { title: 'SUCCESS', const: 3 },
                                { title: 'DANGER', const: 4 },
                                { title: 'LINK', const: 5 },
                                { title: 'PREMIUM', const: 6 },
                              ],
                              format: 'int32',
                            }),
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [1] }),
                                v.transform((input) => Number(input)),
                                v.literal(1),
                              ),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [2] }),
                                v.transform((input) => Number(input)),
                                v.literal(2),
                              ),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [3] }),
                                v.transform((input) => Number(input)),
                                v.literal(3),
                              ),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [4] }),
                                v.transform((input) => Number(input)),
                                v.literal(4),
                              ),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [5] }),
                                v.transform((input) => Number(input)),
                                v.literal(5),
                              ),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', enum: [6] }),
                                v.transform((input) => Number(input)),
                                v.literal(6),
                              ),
                            ]),
                          ),
                          label: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(80)))),
                          disabled: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: ['boolean', 'null'] }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          url: v.optional(
                            v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(512))),
                          ),
                          sku_id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.union([
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: 'null' }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.null(),
                                  ),
                                  SnowflakeTypeSchema,
                                ]),
                              ),
                            ),
                          ),
                          emoji: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.union([
                                  v.pipe(
                                    v.unknown(),
                                    v.metadata({ type: 'null' }),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.null(),
                                  ),
                                  v.object({
                                    id: v.optional(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.union([
                                            v.pipe(
                                              v.unknown(),
                                              v.metadata({ type: 'null' }),
                                              v.transform((input) =>
                                                input === 'null' ? null : input,
                                              ),
                                              v.null(),
                                            ),
                                            SnowflakeTypeSchema,
                                          ]),
                                        ),
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.maxCodePoints(32)),
                                  }),
                                ]),
                              ),
                            ),
                          ),
                        }),
                        v.object({
                          type: v.pipe(
                            v.unknown(),
                            v.metadata({
                              type: 'integer',
                              oneOf: [
                                {
                                  title: 'ACTION_ROW',
                                  description: 'Container for other components',
                                  const: 1,
                                },
                                { title: 'BUTTON', description: 'Button object', const: 2 },
                                {
                                  title: 'STRING_SELECT',
                                  description: 'Select menu for picking from defined text options',
                                  const: 3,
                                },
                                { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                                {
                                  title: 'USER_SELECT',
                                  description: 'Select menu for users',
                                  const: 5,
                                },
                                {
                                  title: 'ROLE_SELECT',
                                  description: 'Select menu for roles',
                                  const: 6,
                                },
                                {
                                  title: 'MENTIONABLE_SELECT',
                                  description: 'Select menu for mentionables (users and roles)',
                                  const: 7,
                                },
                                {
                                  title: 'CHANNEL_SELECT',
                                  description: 'Select menu for channels',
                                  const: 8,
                                },
                                { title: 'SECTION', description: 'Section component', const: 9 },
                                { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                                {
                                  title: 'THUMBNAIL',
                                  description: 'Thumbnail component',
                                  const: 11,
                                },
                                {
                                  title: 'MEDIA_GALLERY',
                                  description: 'Media gallery component',
                                  const: 12,
                                },
                                { title: 'FILE', description: 'File component', const: 13 },
                                {
                                  title: 'SEPARATOR',
                                  description: 'Separator component',
                                  const: 14,
                                },
                                {
                                  title: 'CONTAINER',
                                  description: 'Container component',
                                  const: 17,
                                },
                                { title: 'LABEL', description: 'Label component', const: 18 },
                                {
                                  title: 'FILE_UPLOAD',
                                  description: 'File upload component',
                                  const: 19,
                                },
                                {
                                  title: 'RADIO_GROUP',
                                  description: 'Radio group component',
                                  const: 21,
                                },
                                {
                                  title: 'CHECKBOX_GROUP',
                                  description: 'Checkbox group component',
                                  const: 22,
                                },
                                { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                              ],
                              format: 'int32',
                            }),
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [1],
                                    description: 'Container for other components',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(1),
                                ),
                                v.description('Container for other components'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [2],
                                    description: 'Button object',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(2),
                                ),
                                v.description('Button object'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [3],
                                    description:
                                      'Select menu for picking from defined text options',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(3),
                                ),
                                v.description('Select menu for picking from defined text options'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [4],
                                    description: 'Text input object',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(4),
                                ),
                                v.description('Text input object'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [5],
                                    description: 'Select menu for users',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(5),
                                ),
                                v.description('Select menu for users'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [6],
                                    description: 'Select menu for roles',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(6),
                                ),
                                v.description('Select menu for roles'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [7],
                                    description: 'Select menu for mentionables (users and roles)',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(7),
                                ),
                                v.description('Select menu for mentionables (users and roles)'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [8],
                                    description: 'Select menu for channels',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(8),
                                ),
                                v.description('Select menu for channels'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [9],
                                    description: 'Section component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(9),
                                ),
                                v.description('Section component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [10],
                                    description: 'Text component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(10),
                                ),
                                v.description('Text component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [11],
                                    description: 'Thumbnail component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(11),
                                ),
                                v.description('Thumbnail component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [12],
                                    description: 'Media gallery component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(12),
                                ),
                                v.description('Media gallery component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [13],
                                    description: 'File component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(13),
                                ),
                                v.description('File component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [14],
                                    description: 'Separator component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(14),
                                ),
                                v.description('Separator component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [17],
                                    description: 'Container component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(17),
                                ),
                                v.description('Container component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [18],
                                    description: 'Label component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(18),
                                ),
                                v.description('Label component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [19],
                                    description: 'File upload component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(19),
                                ),
                                v.description('File upload component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [21],
                                    description: 'Radio group component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(21),
                                ),
                                v.description('Radio group component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [22],
                                    description: 'Checkbox group component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(22),
                                ),
                                v.description('Checkbox group component'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [23],
                                    description: 'Checkbox component',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(23),
                                ),
                                v.description('Checkbox component'),
                              ),
                            ]),
                          ),
                          id: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.metadata({
                                type: ['integer', 'null'],
                                minimum: 0,
                                format: 'int32',
                              }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    format: 'int32',
                                    minimum: 0,
                                    maximum: 2147483647,
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                          ),
                          description: v.optional(
                            v.nullable(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
                            ),
                          ),
                          spoiler: v.optional(
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: ['boolean', 'null'] }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          media: UnfurledMediaRequestSchema,
                        }),
                      ]),
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      spacing: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({
                            oneOf: [
                              { type: 'null' },
                              {
                                type: 'integer',
                                oneOf: [
                                  { title: 'SMALL', description: 'Small spacing', const: 1 },
                                  { title: 'LARGE', description: 'Large spacing', const: 2 },
                                ],
                                format: 'int32',
                              },
                            ],
                          }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.union([
                              v.pipe(
                                v.unknown(),
                                v.metadata({ type: 'null' }),
                                v.transform((input) => (input === 'null' ? null : input)),
                                v.null(),
                              ),
                              v.pipe(
                                v.unknown(),
                                v.metadata({
                                  type: 'integer',
                                  oneOf: [
                                    { title: 'SMALL', description: 'Small spacing', const: 1 },
                                    { title: 'LARGE', description: 'Large spacing', const: 2 },
                                  ],
                                  format: 'int32',
                                }),
                                v.union([
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [1],
                                        description: 'Small spacing',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(1),
                                    ),
                                    v.description('Small spacing'),
                                  ),
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({
                                        type: 'integer',
                                        enum: [2],
                                        description: 'Large spacing',
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.literal(2),
                                    ),
                                    v.description('Large spacing'),
                                  ),
                                ]),
                              ),
                            ]),
                          ),
                        ),
                      ),
                      divider: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['boolean', 'null'] }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                      ),
                    }),
                    v.object({
                      type: v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: 'integer',
                          oneOf: [
                            {
                              title: 'ACTION_ROW',
                              description: 'Container for other components',
                              const: 1,
                            },
                            { title: 'BUTTON', description: 'Button object', const: 2 },
                            {
                              title: 'STRING_SELECT',
                              description: 'Select menu for picking from defined text options',
                              const: 3,
                            },
                            { title: 'TEXT_INPUT', description: 'Text input object', const: 4 },
                            {
                              title: 'USER_SELECT',
                              description: 'Select menu for users',
                              const: 5,
                            },
                            {
                              title: 'ROLE_SELECT',
                              description: 'Select menu for roles',
                              const: 6,
                            },
                            {
                              title: 'MENTIONABLE_SELECT',
                              description: 'Select menu for mentionables (users and roles)',
                              const: 7,
                            },
                            {
                              title: 'CHANNEL_SELECT',
                              description: 'Select menu for channels',
                              const: 8,
                            },
                            { title: 'SECTION', description: 'Section component', const: 9 },
                            { title: 'TEXT_DISPLAY', description: 'Text component', const: 10 },
                            { title: 'THUMBNAIL', description: 'Thumbnail component', const: 11 },
                            {
                              title: 'MEDIA_GALLERY',
                              description: 'Media gallery component',
                              const: 12,
                            },
                            { title: 'FILE', description: 'File component', const: 13 },
                            { title: 'SEPARATOR', description: 'Separator component', const: 14 },
                            { title: 'CONTAINER', description: 'Container component', const: 17 },
                            { title: 'LABEL', description: 'Label component', const: 18 },
                            {
                              title: 'FILE_UPLOAD',
                              description: 'File upload component',
                              const: 19,
                            },
                            {
                              title: 'RADIO_GROUP',
                              description: 'Radio group component',
                              const: 21,
                            },
                            {
                              title: 'CHECKBOX_GROUP',
                              description: 'Checkbox group component',
                              const: 22,
                            },
                            { title: 'CHECKBOX', description: 'Checkbox component', const: 23 },
                          ],
                          format: 'int32',
                        }),
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [1],
                                description: 'Container for other components',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(1),
                            ),
                            v.description('Container for other components'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [2],
                                description: 'Button object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(2),
                            ),
                            v.description('Button object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [3],
                                description: 'Select menu for picking from defined text options',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(3),
                            ),
                            v.description('Select menu for picking from defined text options'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [4],
                                description: 'Text input object',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(4),
                            ),
                            v.description('Text input object'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [5],
                                description: 'Select menu for users',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(5),
                            ),
                            v.description('Select menu for users'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [6],
                                description: 'Select menu for roles',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(6),
                            ),
                            v.description('Select menu for roles'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [7],
                                description: 'Select menu for mentionables (users and roles)',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(7),
                            ),
                            v.description('Select menu for mentionables (users and roles)'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [8],
                                description: 'Select menu for channels',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(8),
                            ),
                            v.description('Select menu for channels'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [9],
                                description: 'Section component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(9),
                            ),
                            v.description('Section component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [10],
                                description: 'Text component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(10),
                            ),
                            v.description('Text component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [11],
                                description: 'Thumbnail component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(11),
                            ),
                            v.description('Thumbnail component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [12],
                                description: 'Media gallery component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(12),
                            ),
                            v.description('Media gallery component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [13],
                                description: 'File component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(13),
                            ),
                            v.description('File component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [14],
                                description: 'Separator component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(14),
                            ),
                            v.description('Separator component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [17],
                                description: 'Container component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(17),
                            ),
                            v.description('Container component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [18],
                                description: 'Label component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(18),
                            ),
                            v.description('Label component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [19],
                                description: 'File upload component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(19),
                            ),
                            v.description('File upload component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [21],
                                description: 'Radio group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(21),
                            ),
                            v.description('Radio group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [22],
                                description: 'Checkbox group component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(22),
                            ),
                            v.description('Checkbox group component'),
                          ),
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                enum: [23],
                                description: 'Checkbox component',
                              }),
                              v.transform((input) => Number(input)),
                              v.literal(23),
                            ),
                            v.description('Checkbox component'),
                          ),
                        ]),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.metadata({ type: ['integer', 'null'], minimum: 0, format: 'int32' }),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({
                                type: 'integer',
                                format: 'int32',
                                minimum: 0,
                                maximum: 2147483647,
                              }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                              v.minValue(0),
                            ),
                          ),
                        ),
                      ),
                      content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                    }),
                  ]),
                ),
                v.maxLength(40),
              ),
            ),
          ),
          flags: v.pipe(
            v.unknown(),
            v.metadata({ type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          attachments: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    id: SnowflakeTypeSchema,
                    filename: v.optional(
                      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
                    ),
                    description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
                    duration_secs: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: ['number', 'null'],
                          minimum: 0,
                          maximum: 2147483647,
                          format: 'double',
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({
                              type: 'number',
                              format: 'double',
                              minimum: 0,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0),
                            v.maxValue(2147483647),
                          ),
                        ),
                      ),
                    ),
                    waveform: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(400)))),
                    title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
                    is_spoiler: v.optional(
                      v.pipe(
                        v.unknown(),
                        v.metadata({ type: ['boolean', 'null'] }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                    ),
                  }),
                ),
                v.maxLength(10),
              ),
            ),
          ),
          poll: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.metadata({ type: 'null' }),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
                v.object({
                  question: v.pipe(
                    v.partial(
                      v.object({
                        text: v.pipe(
                          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))),
                          v.description('The text of the field'),
                        ),
                        emoji: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.union([
                                v.pipe(
                                  v.unknown(),
                                  v.metadata({ type: 'null' }),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.null(),
                                ),
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.union([
                                            v.pipe(
                                              v.unknown(),
                                              v.metadata({ type: 'null' }),
                                              v.transform((input) =>
                                                input === 'null' ? null : input,
                                              ),
                                              v.null(),
                                            ),
                                            SnowflakeTypeSchema,
                                          ]),
                                        ),
                                      ),
                                      v.description('The ID of the custom emoji'),
                                    ),
                                    name: v.pipe(
                                      v.nullable(v.pipe(v.string(), v.maxCodePoints(32))),
                                      v.description(
                                        'The name of the emoji, or the unicode emoji character',
                                      ),
                                    ),
                                    animated: v.pipe(
                                      v.pipe(
                                        v.unknown(),
                                        v.metadata({
                                          type: ['boolean', 'null'],
                                          description: 'Whether the emoji is animated',
                                        }),
                                        v.transform((input) => (input === 'null' ? null : input)),
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                        ),
                                      ),
                                      v.description('Whether the emoji is animated'),
                                    ),
                                  }),
                                ),
                              ]),
                            ),
                          ),
                          v.description('The emoji of the field'),
                        ),
                      }),
                    ),
                    v.description('The question of the poll. Only `text` is supported.'),
                  ),
                  answers: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.object({
                          poll_media: v.pipe(
                            v.partial(
                              v.object({
                                text: v.pipe(
                                  v.nullable(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
                                  ),
                                  v.description('The text of the field'),
                                ),
                                emoji: v.pipe(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) => (input === 'null' ? null : input)),
                                    v.nullable(
                                      v.union([
                                        v.pipe(
                                          v.unknown(),
                                          v.metadata({ type: 'null' }),
                                          v.transform((input) => (input === 'null' ? null : input)),
                                          v.null(),
                                        ),
                                        v.partial(
                                          v.object({
                                            id: v.pipe(
                                              v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.nullable(
                                                  v.union([
                                                    v.pipe(
                                                      v.unknown(),
                                                      v.metadata({ type: 'null' }),
                                                      v.transform((input) =>
                                                        input === 'null' ? null : input,
                                                      ),
                                                      v.null(),
                                                    ),
                                                    SnowflakeTypeSchema,
                                                  ]),
                                                ),
                                              ),
                                              v.description('The ID of the custom emoji'),
                                            ),
                                            name: v.pipe(
                                              v.nullable(v.pipe(v.string(), v.maxCodePoints(32))),
                                              v.description(
                                                'The name of the emoji, or the unicode emoji character',
                                              ),
                                            ),
                                            animated: v.pipe(
                                              v.pipe(
                                                v.unknown(),
                                                v.metadata({
                                                  type: ['boolean', 'null'],
                                                  description: 'Whether the emoji is animated',
                                                }),
                                                v.transform((input) =>
                                                  input === 'null' ? null : input,
                                                ),
                                                v.nullable(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                    ),
                                                    v.transform((input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              v.description('Whether the emoji is animated'),
                                            ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  ),
                                  v.description('The emoji of the field'),
                                ),
                              }),
                            ),
                            v.description('The data of the answer'),
                          ),
                        }),
                      ),
                      v.minLength(1),
                      v.maxLength(10),
                    ),
                    v.description('Each of the answers available in the poll, up to 10'),
                  ),
                  allow_multiselect: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: ['boolean', 'null'],
                          description: 'Whether a user can select multiple answers',
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        ),
                      ),
                      v.description('Whether a user can select multiple answers'),
                    ),
                  ),
                  layout_type: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.metadata({
                          description: 'The layout type of the poll. Defaults to... DEFAULT!',
                          oneOf: [
                            { type: 'null' },
                            {
                              type: 'integer',
                              oneOf: [
                                {
                                  title: 'DEFAULT',
                                  description: 'The, uhm, default layout type.',
                                  const: 1,
                                },
                              ],
                              format: 'int32',
                            },
                          ],
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.union([
                            v.pipe(
                              v.unknown(),
                              v.metadata({ type: 'null' }),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.null(),
                            ),
                            v.pipe(
                              v.unknown(),
                              v.metadata({
                                type: 'integer',
                                oneOf: [
                                  {
                                    title: 'DEFAULT',
                                    description: 'The, uhm, default layout type.',
                                    const: 1,
                                  },
                                ],
                                format: 'int32',
                              }),
                              v.union([
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({
                                      type: 'integer',
                                      enum: [1],
                                      description: 'The, uhm, default layout type.',
                                    }),
                                    v.transform((input) => Number(input)),
                                    v.literal(1),
                                  ),
                                  v.description('The, uhm, default layout type.'),
                                ),
                              ]),
                            ),
                          ]),
                        ),
                      ),
                      v.description('The layout type of the poll. Defaults to... DEFAULT!'),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.metadata({
                          type: ['integer', 'null'],
                          description:
                            'Number of hours the poll should be open for, up to 32 days. Defaults to 24',
                          minimum: 1,
                          maximum: 768,
                          format: 'int32',
                        }),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              format: 'int32',
                              minimum: 1,
                              maximum: 768,
                              description:
                                'Number of hours the poll should be open for, up to 32 days. Defaults to 24',
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                            v.minValue(1),
                            v.maxValue(768),
                          ),
                        ),
                      ),
                      v.description(
                        'Number of hours the poll should be open for, up to 32 days. Defaults to 24',
                      ),
                    ),
                  ),
                }),
              ]),
            ),
          ),
          shared_client_theme: v.pipe(
            v.unknown(),
            v.metadata({
              oneOf: [
                { type: 'null' },
                {
                  type: 'object',
                  properties: {
                    colors: {
                      type: 'array',
                      items: { type: 'string', minLength: 6, maxLength: 6 },
                      minItems: 1,
                      maxItems: 5,
                    },
                    gradient_angle: { type: 'integer', minimum: 0, maximum: 360, format: 'int32' },
                    base_mix: { type: 'integer', minimum: 0, maximum: 100, format: 'int32' },
                    base_theme: {
                      oneOf: [
                        { type: 'null' },
                        {
                          type: 'integer',
                          oneOf: [
                            { title: 'UNSET', description: 'No base theme', const: 0 },
                            { title: 'DARK', description: 'Dark base theme', const: 1 },
                            { title: 'LIGHT', description: 'Light base theme', const: 2 },
                            { title: 'DARKER', description: 'Darker base theme', const: 3 },
                            { title: 'MIDNIGHT', description: 'Midnight base theme', const: 4 },
                          ],
                          format: 'int32',
                        },
                      ],
                    },
                  },
                  required: ['colors', 'gradient_angle', 'base_mix'],
                },
              ],
            }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.metadata({ type: 'null' }),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
                v.object({
                  colors: v.pipe(
                    v.unknown(),
                    v.metadata({
                      type: 'array',
                      items: { type: 'string', minLength: 6, maxLength: 6 },
                      minItems: 1,
                      maxItems: 5,
                    }),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.codePoints(6))),
                    v.minLength(1),
                    v.maxLength(5),
                  ),
                  gradient_angle: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 360 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(0),
                    v.maxValue(360),
                  ),
                  base_mix: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(0),
                    v.maxValue(100),
                  ),
                  base_theme: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.metadata({
                        oneOf: [
                          { type: 'null' },
                          {
                            type: 'integer',
                            oneOf: [
                              { title: 'UNSET', description: 'No base theme', const: 0 },
                              { title: 'DARK', description: 'Dark base theme', const: 1 },
                              { title: 'LIGHT', description: 'Light base theme', const: 2 },
                              { title: 'DARKER', description: 'Darker base theme', const: 3 },
                              { title: 'MIDNIGHT', description: 'Midnight base theme', const: 4 },
                            ],
                            format: 'int32',
                          },
                        ],
                      }),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.union([
                          v.pipe(
                            v.unknown(),
                            v.metadata({ type: 'null' }),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.null(),
                          ),
                          v.pipe(
                            v.unknown(),
                            v.metadata({
                              type: 'integer',
                              oneOf: [
                                { title: 'UNSET', description: 'No base theme', const: 0 },
                                { title: 'DARK', description: 'Dark base theme', const: 1 },
                                { title: 'LIGHT', description: 'Light base theme', const: 2 },
                                { title: 'DARKER', description: 'Darker base theme', const: 3 },
                                { title: 'MIDNIGHT', description: 'Midnight base theme', const: 4 },
                              ],
                              format: 'int32',
                            }),
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [0],
                                    description: 'No base theme',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(0),
                                ),
                                v.description('No base theme'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [1],
                                    description: 'Dark base theme',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(1),
                                ),
                                v.description('Dark base theme'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [2],
                                    description: 'Light base theme',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(2),
                                ),
                                v.description('Light base theme'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [3],
                                    description: 'Darker base theme',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(3),
                                ),
                                v.description('Darker base theme'),
                              ),
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [4],
                                    description: 'Midnight base theme',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(4),
                                ),
                                v.description('Midnight base theme'),
                              ),
                            ]),
                          ),
                        ]),
                      ),
                    ),
                  ),
                }),
              ]),
            ),
          ),
          message_reference: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.metadata({ type: 'null' }),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
                v.object({
                  guild_id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.union([
                          v.pipe(
                            v.unknown(),
                            v.metadata({ type: 'null' }),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.null(),
                          ),
                          SnowflakeTypeSchema,
                        ]),
                      ),
                    ),
                  ),
                  channel_id: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.union([
                          v.pipe(
                            v.unknown(),
                            v.metadata({ type: 'null' }),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.null(),
                          ),
                          SnowflakeTypeSchema,
                        ]),
                      ),
                    ),
                  ),
                  message_id: SnowflakeTypeSchema,
                  fail_if_not_exists: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.metadata({ type: ['boolean', 'null'] }),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                      ),
                    ),
                  ),
                  type: v.optional(
                    v.pipe(
                      v.unknown(),
                      v.metadata({
                        oneOf: [
                          { type: 'null' },
                          {
                            type: 'integer',
                            oneOf: [
                              { title: 'DEFAULT', description: 'Reference to a message', const: 0 },
                            ],
                            format: 'int32',
                          },
                        ],
                      }),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.union([
                          v.pipe(
                            v.unknown(),
                            v.metadata({ type: 'null' }),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.null(),
                          ),
                          v.pipe(
                            v.unknown(),
                            v.metadata({
                              type: 'integer',
                              oneOf: [
                                {
                                  title: 'DEFAULT',
                                  description: 'Reference to a message',
                                  const: 0,
                                },
                              ],
                              format: 'int32',
                            }),
                            v.union([
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({
                                    type: 'integer',
                                    enum: [0],
                                    description: 'Reference to a message',
                                  }),
                                  v.transform((input) => Number(input)),
                                  v.literal(0),
                                ),
                                v.description('Reference to a message'),
                              ),
                            ]),
                          ),
                        ]),
                      ),
                    ),
                  ),
                }),
              ]),
            ),
          ),
          nonce: v.pipe(
            v.unknown(),
            v.metadata({
              oneOf: [
                {
                  type: 'integer',
                  minimum: -9223372036854776000,
                  maximum: 9223372036854776000,
                  format: 'int64',
                },
                { type: 'string', maxLength: 25, format: 'nonce' },
                { type: 'null' },
              ],
            }),
            v.union([
              v.pipe(
                v.string(),
                v.metadata({
                  type: 'integer',
                  minimum: -9223372036854776000,
                  maximum: 9223372036854776000,
                  format: 'int64',
                }),
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775808n),
                ),
              ),
              v.pipe(v.string(), v.maxCodePoints(25)),
              v.pipe(
                v.unknown(),
                v.metadata({ type: 'null' }),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
          enforce_nonce: v.pipe(
            v.unknown(),
            v.metadata({ type: ['boolean', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          tts: v.pipe(
            v.unknown(),
            v.metadata({ type: ['boolean', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lobbies/:lobby_id/messages/:message_id/moderation-metadata',
    describeRoute({
      description: 'Update the external moderation metadata for a lobby message.',
      operationId: 'update_lobby_message_external_moderation_metadata',
      responses: {
        '204': {
          description: '204 response for update_lobby_message_external_moderation_metadata',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/X-RateLimit-Reset' },
            'X-RateLimit-Reset-After': { $ref: '#/components/headers/X-RateLimit-Reset-After' },
            'X-RateLimit-Bucket': { $ref: '#/components/headers/X-RateLimit-Bucket' },
          },
        },
        '429': ClientRatelimitedResponseResponse,
        '4XX': ClientErrorResponseResponse,
      },
      security: [{ BotToken: [] }],
    }),
    validator(
      'param',
      v.object({ lobby_id: SnowflakeTypeSchema, message_id: SnowflakeTypeSchema }),
    ),
    validator(
      'json',
      v.pipe(
        v.pipe(
          v.partial(v.looseObject({})),
          v.check((input) => Object.keys(input).length <= 5),
          v.check((input) =>
            Object.values(input).every(
              (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(2000)), value).success,
            ),
          ),
        ),
        v.description('The moderation metadata attached to the message'),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.pipe(
          v.partial(v.looseObject({})),
          v.check((input) => Object.keys(input).length <= 5),
          v.check((input) =>
            Object.values(input).every(
              (value) => v.safeParse(v.pipe(v.string(), v.maxCodePoints(2000)), value).success,
            ),
          ),
        ),
        v.description('The moderation metadata attached to the message'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
