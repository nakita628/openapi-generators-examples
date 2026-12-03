import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.union([v.array(ChannelDetailsSchema), v.array(v.string())])),
            },
            'application/x-msgpack': {
              schema: resolver(v.union([v.array(ChannelDetailsSchema), v.array(v.string())])),
            },
            'text/html': { schema: resolver(v.string()) },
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
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        prefix: v.optional(v.string()),
        by: v.optional(v.picklist(['value', 'id'])),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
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
    validator('param', v.object({ channel_id: v.string() })),
    validator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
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
            'application/json': { schema: resolver(v.array(MessageSchema)) },
            'application/x-msgpack': { schema: resolver(v.array(MessageSchema)) },
            'text/html': { schema: resolver(v.string()) },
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
    validator('param', v.object({ channel_id: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        start: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        end: v.optional(v.string(), 'now'),
        direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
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
              schema: resolver(v.partial(v.object({ channel: v.string(), messageId: v.string() }))),
            },
            'application/x-msgpack': {
              schema: resolver(v.partial(v.object({ channel: v.string(), messageId: v.string() }))),
            },
            'text/html': {
              schema: resolver(v.partial(v.object({ channel: v.string(), messageId: v.string() }))),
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
    validator('param', v.object({ channel_id: v.string() })),
    validator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    validator('json', MessageSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            clientId: v.pipe(
              v.string(),
              v.description(
                'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
              ),
            ),
            connectionId: v.pipe(
              v.string(),
              v.description('The connection ID of the publisher of this message.'),
            ),
            data: v.pipe(
              v.string(),
              v.description('The string encoded payload, with the encoding specified below.'),
            ),
            encoding: v.pipe(
              v.string(),
              v.description(
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
              ),
            ),
            extras: ExtrasSchema,
            id: v.pipe(
              v.string(),
              v.description(
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              ),
              v.metadata({ readOnly: true }),
            ),
            name: v.pipe(v.string(), v.description('The event name, if provided.')),
            timestamp: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Message object.'),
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
            'application/json': { schema: resolver(v.array(PresenceMessageSchema)) },
            'application/x-msgpack': { schema: resolver(v.array(PresenceMessageSchema)) },
            'text/html': { schema: resolver(v.string()) },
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
    validator('param', v.object({ channel_id: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        clientId: v.optional(v.string()),
        connectionId: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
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
            'application/json': { schema: resolver(v.array(PresenceMessageSchema)) },
            'application/x-msgpack': { schema: resolver(v.array(PresenceMessageSchema)) },
            'text/html': { schema: resolver(v.string()) },
          },
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get presence history of a channel',
      tags: ['History'],
    }),
    validator('param', v.object({ channel_id: v.string() })),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        start: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        end: v.optional(v.string(), 'now'),
        direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
