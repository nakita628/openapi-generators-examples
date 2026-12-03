import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExtrasSchema, MessageSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    sValidator(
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
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/messages',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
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
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/messages',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
      'query',
      z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    sValidator('json', MessageSchema),
    sValidator(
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
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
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
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence/history',
    sValidator('param', z.object({ channel_id: z.string() })),
    sValidator(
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
    sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
