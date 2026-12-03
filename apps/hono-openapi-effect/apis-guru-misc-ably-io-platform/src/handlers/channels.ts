import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ChannelDetailsSchema,
  ExtrasSchema,
  MessageSchema,
  PresenceMessageSchema,
  ErrorResponse,
} from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    describeRoute({
      description: 'Enumerate all active channels of the application',
      operationId: 'getMetadataOfAllChannels',
      responses: {
        '2XX': {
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
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
        },
        default: ErrorResponse,
      },
      summary: 'Enumerate all active channels of the application',
      tags: ['Status'],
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
  .get(
    '/channels/:channel_id',
    describeRoute({
      description: 'Get metadata of a channel',
      operationId: 'getMetadataOfChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelDetailsSchema)),
            },
          },
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get metadata of a channel',
      tags: ['Status'],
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
    '/channels/:channel_id/messages',
    describeRoute({
      description: 'Get message history for a channel',
      operationId: 'getMessagesByChannel',
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
          headers: {
            link: { $ref: '#/components/headers/Link' },
            'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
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
      summary: 'Get message history for a channel',
      tags: ['History'],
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
      description: 'Publish a message to the specified channel',
      operationId: 'publishMessagesToChannel',
      responses: {
        '2XX': {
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
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
        },
        default: ErrorResponse,
      },
      summary: 'Publish a message to a channel',
      tags: ['Publishing'],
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
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string encoded payload, with the encoding specified below.',
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
            }),
          ),
          extras: Schema.optionalKey(ExtrasSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The event name, if provided.' }),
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
        }).annotate({ description: 'Message object.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence',
    describeRoute({
      description: 'Get presence on a channel',
      operationId: 'getPresenceOfChannel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
          headers: {
            link: { $ref: '#/components/headers/Link' },
            'x-ably-serverid': { $ref: '#/components/headers/ServerId' },
          },
        },
        default: ErrorResponse,
      },
      summary: 'Get presence of a channel',
      tags: ['Status'],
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
      description: 'Get presence on a channel',
      operationId: 'getPresenceHistoryOfChannel',
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'application/x-msgpack': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresenceMessageSchema))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get presence history of a channel',
      tags: ['History'],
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
