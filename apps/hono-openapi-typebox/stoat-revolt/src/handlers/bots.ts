import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(BotWithUserResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', toStandardSchemaV1(DataCreateBotSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PublicBotSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: IdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: IdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          permissions: Type.Optional(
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
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InviteBotDestinationSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FetchBotResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BotWithUserResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
    validator('json', toStandardSchemaV1(DataEditBotSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OwnedBotsResponseSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(DiscoverRequestSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bot_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
