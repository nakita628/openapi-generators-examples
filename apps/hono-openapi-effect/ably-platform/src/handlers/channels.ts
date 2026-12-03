import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MessageSchema,
  ExtrasSchema,
  PresenceMessageSchema,
  ChannelDetailsSchema,
  ErrorResponse,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          start: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
          direction: Schema.Literals(['forwards', 'backwards']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('backwards')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channel: Schema.optionalKey(Schema.String),
                    messageId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
            'application/x-msgpack': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channel: Schema.optionalKey(Schema.String),
                    messageId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channel: Schema.optionalKey(Schema.String),
                    messageId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MessageSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The event name, if provided.' }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string encoded payload, with the encoding specified below.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              readOnly: true,
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
              readOnly: true,
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
            }),
          ),
          connectionId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID of the publisher of this message.',
            }),
          ),
          extras: Schema.optionalKey(ExtrasSchema),
        }).annotate({ description: 'Message object.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          clientId: Schema.optionalKey(Schema.String),
          connectionId: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          start: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
          direction: Schema.Literals(['forwards', 'backwards']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('backwards')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelDetailsSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([Schema.Array(ChannelDetailsSchema), Schema.Array(Schema.String)]),
                ),
              ),
            },
            'application/x-msgpack': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([Schema.Array(ChannelDetailsSchema), Schema.Array(Schema.String)]),
                ),
              ),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          prefix: Schema.optionalKey(Schema.String),
          by: Schema.optionalKey(Schema.Literals(['value', 'id'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
