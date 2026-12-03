import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  IdSchema,
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  PublicBotSchema,
  FetchBotResponseSchema,
  OwnedBotsResponseSchema,
  DataEditBotSchema,
  DiscoverRequestSchema,
} from '../components'

export const botsHandler = new Hono()
  .post(
    '/bots/create',
    describeRoute({
      tags: ['Bots'],
      summary: 'Create Bot',
      description: 'Create a new Revolt bot.',
      operationId: 'create_create_bot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BotWithUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DataCreateBotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:target/invite',
    describeRoute({
      tags: ['Bots'],
      summary: 'Fetch Public Bot',
      description: 'Fetch details of a public (or owned) bot by its id.',
      operationId: 'fetch_public_fetch_public_bot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PublicBotSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:target/invite',
    describeRoute({
      tags: ['Bots'],
      summary: 'Invite Bot',
      description: 'Invite a bot to a server or group by its id.`',
      operationId: 'invite_invite_bot',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InviteBotDestinationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:bot_id',
    describeRoute({
      tags: ['Bots'],
      summary: 'Fetch Bot',
      description: 'Fetch details of a bot you own by its id.',
      operationId: 'fetch_fetch_bot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FetchBotResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:bot_id',
    describeRoute({
      tags: ['Bots'],
      summary: 'Delete Bot',
      description: 'Delete a bot by its id.',
      operationId: 'delete_delete_bot',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bots/:bot_id',
    describeRoute({
      tags: ['Bots'],
      summary: 'Edit Bot',
      description: 'Edit bot details by its id.',
      operationId: 'edit_edit_bot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BotWithUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(DataEditBotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/@me',
    describeRoute({
      tags: ['Bots'],
      summary: 'Fetch Owned Bots',
      description: 'Fetch all of the bots that you have control over.',
      operationId: 'fetch_owned_fetch_owned_bots',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OwnedBotsResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bots/:bot_id/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_get_bot_discover_get_bot',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverRequestSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bots/:bot_id/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Add bot to Discover',
      description:
        'This puts your bot into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_add_bot_discover_add_bot',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:bot_id/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_remove_bot_discover_remove_bot',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
