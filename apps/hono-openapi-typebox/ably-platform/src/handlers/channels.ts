import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MessageSchema,
  ExtrasSchema,
  PresenceMessageSchema,
  ChannelDetailsSchema,
  ErrorResponse,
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

export const channelsHandler = new Hono()
  .get(
    '/channels/:channel_id/messages',
    describeRoute({
      summary: 'Get message history for a channel',
      operationId: 'getMessagesByChannel',
      tags: ['History'],
      description: 'Get message history for a channel',
      responses: {
        '2XX': {
          description: 'OK',
          headers: {
            link: { $ref: '#/components/headers/Link' },
            'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MessageSchema))) },
            'application/x-msgpack': {
              schema: resolver(toStandardSchemaV1(Type.Array(MessageSchema))),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: {
          description: 'Error',
          headers: {
            'x-ably-errorcode': { $ref: '#/components/headers/ErrorCode' },
            'x-ably-errormessage': { $ref: '#/components/headers/ErrorMessage' },
            'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
          start: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end: Type.Optional(Type.String({ default: 'now' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], {
              default: 'backwards',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/messages',
    describeRoute({
      summary: 'Publish a message to a channel',
      operationId: 'publishMessagesToChannel',
      description: 'Publish a message to the specified channel',
      tags: ['Publishing'],
      responses: {
        '2XX': {
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(Type.String()),
                    messageId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
            'application/x-msgpack': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(Type.String()),
                    messageId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    channel: Type.Optional(Type.String()),
                    messageId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(MessageSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(Type.String({ description: 'The event name, if provided.' })),
            data: Type.Optional(
              Type.String({
                description: 'The string encoded payload, with the encoding specified below.',
              }),
            ),
            id: Type.Optional(
              Type.String({
                description:
                  'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
                readOnly: true,
              }),
            ),
            timestamp: Type.Optional(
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
            encoding: Type.Optional(
              Type.String({
                description:
                  'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
              }),
            ),
            clientId: Type.Optional(
              Type.String({
                description:
                  'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
              }),
            ),
            connectionId: Type.Optional(
              Type.String({ description: 'The connection ID of the publisher of this message.' }),
            ),
            extras: Type.Optional(ExtrasSchema),
          },
          { description: 'Message object.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence',
    describeRoute({
      summary: 'Get presence of a channel',
      operationId: 'getPresenceOfChannel',
      description: 'Get presence on a channel',
      tags: ['Status'],
      responses: {
        '200': {
          description: 'OK',
          headers: {
            link: { $ref: '#/components/headers/Link' },
            'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(toStandardSchemaV1(Type.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
          clientId: Type.Optional(Type.String()),
          connectionId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence/history',
    describeRoute({
      summary: 'Get presence history of a channel',
      operationId: 'getPresenceHistoryOfChannel',
      description: 'Get presence on a channel',
      tags: ['History'],
      responses: {
        '2XX': {
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(toStandardSchemaV1(Type.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
          start: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end: Type.Optional(Type.String({ default: 'now' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], {
              default: 'backwards',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    describeRoute({
      summary: 'Get metadata of a channel',
      operationId: 'getMetadataOfChannel',
      description: 'Get metadata of a channel',
      tags: ['Status'],
      responses: {
        '200': {
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChannelDetailsSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    describeRoute({
      summary: 'Enumerate all active channels of the application',
      operationId: 'getMetadataOfAllChannels',
      description: 'Enumerate all active channels of the application',
      tags: ['Status'],
      responses: {
        '2XX': {
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Type.Array(ChannelDetailsSchema), Type.Array(Type.String())]),
                ),
              ),
            },
            'application/x-msgpack': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Type.Array(ChannelDetailsSchema), Type.Array(Type.String())]),
                ),
              ),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('jsonp'),
              Type.Literal('msgpack'),
              Type.Literal('html'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          prefix: Type.Optional(Type.String()),
          by: Type.Optional(Type.Union([Type.Literal('value'), Type.Literal('id')])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
