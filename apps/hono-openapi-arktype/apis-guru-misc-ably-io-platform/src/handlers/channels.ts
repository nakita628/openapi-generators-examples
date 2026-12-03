import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(type(ChannelDetailsSchema).array()).or('string[]')),
            },
            'application/x-msgpack': {
              schema: resolver(type(type(ChannelDetailsSchema).array()).or('string[]')),
            },
            'text/html': { schema: resolver(type('string')) },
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
  .get(
    '/channels/:channel_id',
    describeRoute({
      description: 'Get metadata of a channel',
      operationId: 'getMetadataOfChannel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelDetailsSchema) } },
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get metadata of a channel',
      tags: ['Status'],
    }),
    validator('param', type({ channel_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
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
            'application/json': { schema: resolver(type(MessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(MessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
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
      description: 'Publish a message to the specified channel',
      operationId: 'publishMessagesToChannel',
      responses: {
        '2XX': {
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
          description: 'OK',
          headers: { 'x-ably-serverid': { $ref: '#/components/headers/ServerId' } },
        },
        default: ErrorResponse,
      },
      summary: 'Publish a message to a channel',
      tags: ['Publishing'],
    }),
    validator('param', type({ channel_id: 'string' })),
    validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    validator('header', type({ 'x-ably-version?': 'string' })),
    validator('json', MessageSchema),
    validator(
      'form',
      type({
        'clientId?': type('string').describe(
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        ),
        'connectionId?': type('string').describe(
          'The connection ID of the publisher of this message.',
        ),
        'data?': type('string').describe(
          'The string encoded payload, with the encoding specified below.',
        ),
        'encoding?': type('string').describe(
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        ),
        'extras?': ExtrasSchema,
        'id?': type('string').describe(
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        ),
        'name?': type('string').describe('The event name, if provided.'),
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
      }).describe('Message object.'),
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
            'application/json': { schema: resolver(type(PresenceMessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(PresenceMessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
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
      description: 'Get presence on a channel',
      operationId: 'getPresenceHistoryOfChannel',
      responses: {
        '2XX': {
          content: {
            'application/json': { schema: resolver(type(PresenceMessageSchema).array()) },
            'application/x-msgpack': { schema: resolver(type(PresenceMessageSchema).array()) },
            'text/html': { schema: resolver(type('string')) },
          },
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get presence history of a channel',
      tags: ['History'],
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
