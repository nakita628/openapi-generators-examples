import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.xor([z.array(ChannelDetailsSchema), z.array(z.string())])),
            },
            'application/x-msgpack': {
              schema: resolver(z.xor([z.array(ChannelDetailsSchema), z.array(z.string())])),
            },
            'text/html': { schema: resolver(z.string()) },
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        by: z.enum(['value', 'id']).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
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
    validator('param', z.object({ channel_id: z.string() })),
    validator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.array(MessageSchema)) },
            'application/x-msgpack': { schema: resolver(z.array(MessageSchema)) },
            'text/html': { schema: resolver(z.string()) },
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
    validator('param', z.object({ channel_id: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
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
                z.object({
                  channel: z.string().exactOptional(),
                  messageId: z.string().exactOptional(),
                }),
              ),
            },
            'application/x-msgpack': {
              schema: resolver(
                z.object({
                  channel: z.string().exactOptional(),
                  messageId: z.string().exactOptional(),
                }),
              ),
            },
            'text/html': {
              schema: resolver(
                z.object({
                  channel: z.string().exactOptional(),
                  messageId: z.string().exactOptional(),
                }),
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
    validator('param', z.object({ channel_id: z.string() })),
    validator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    validator('json', MessageSchema),
    validator(
      'form',
      z
        .object({
          clientId: z
            .string()
            .meta({
              description:
                'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
            })
            .exactOptional(),
          connectionId: z
            .string()
            .meta({ description: 'The connection ID of the publisher of this message.' })
            .exactOptional(),
          data: z
            .string()
            .meta({ description: 'The string encoded payload, with the encoding specified below.' })
            .exactOptional(),
          encoding: z
            .string()
            .meta({
              description:
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
            })
            .exactOptional(),
          extras: ExtrasSchema.exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              readOnly: true,
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The event name, if provided.' }).exactOptional(),
          timestamp: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'Message object.' }),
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
            'application/json': { schema: resolver(z.array(PresenceMessageSchema)) },
            'application/x-msgpack': { schema: resolver(z.array(PresenceMessageSchema)) },
            'text/html': { schema: resolver(z.string()) },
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
    validator('param', z.object({ channel_id: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        clientId: z.string().exactOptional(),
        connectionId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.array(PresenceMessageSchema)) },
            'application/x-msgpack': { schema: resolver(z.array(PresenceMessageSchema)) },
            'text/html': { schema: resolver(z.string()) },
          },
          description: 'OK',
          headers: { link: { $ref: '#/components/headers/Link' } },
        },
        default: ErrorResponse,
      },
      summary: 'Get presence history of a channel',
      tags: ['History'],
    }),
    validator('param', z.object({ channel_id: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
