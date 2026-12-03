import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type(MessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(MessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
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
    validator('param', type({ channel_id: 'string' })),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'start?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'end?': 'string',
        'direction?': "'forwards' | 'backwards'",
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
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
              schema: resolver(type({ 'channel?': 'string', 'messageId?': 'string' })),
            },
            'application/x-msgpack': {
              schema: resolver(type({ 'channel?': 'string', 'messageId?': 'string' })),
            },
            'text/html': {
              schema: resolver(type({ 'channel?': 'string', 'messageId?': 'string' })),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ channel_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', MessageSchema),
    validator(
      'form',
      type({
        'name?': type('string').describe('The event name, if provided.'),
        'data?': type('string').describe(
          'The string encoded payload, with the encoding specified below.',
        ),
        'id?': type('string').describe(
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        ),
        'timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          ),
        'encoding?': type('string').describe(
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        ),
        'clientId?': type('string').describe(
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        ),
        'connectionId?': type('string').describe(
          'The connection ID of the publisher of this message.',
        ),
        'extras?': ExtrasSchema,
      }).describe('Message object.'),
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
            'application/json': { schema: resolver(type(PresenceMessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(PresenceMessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ channel_id: 'string' })),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'clientId?': 'string',
        'connectionId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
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
            'application/json': { schema: resolver(type(PresenceMessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(PresenceMessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ channel_id: 'string' })),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'start?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'end?': 'string',
        'direction?': "'forwards' | 'backwards'",
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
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
          content: { 'application/json': { schema: resolver(ChannelDetailsSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ channel_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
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
              schema: resolver(type(type(ChannelDetailsSchema).array()).or('string[]')),
            },
            'application/x-msgpack': {
              schema: resolver(type(type(ChannelDetailsSchema).array()).or('string[]')),
            },
            'text/html': { schema: resolver(type('string')) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'prefix?': 'string',
        'by?': "'value' | 'id'",
      }),
    ),
    validator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
