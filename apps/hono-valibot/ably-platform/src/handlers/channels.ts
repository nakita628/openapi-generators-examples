import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageSchema, ExtrasSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels/:channel_id/messages',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/messages',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    sValidator('json', MessageSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The event name, if provided.')),
            data: v.pipe(
              v.string(),
              v.description('The string encoded payload, with the encoding specified below.'),
            ),
            id: v.pipe(
              v.string(),
              v.description(
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              ),
              v.metadata({ readOnly: true }),
            ),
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
            encoding: v.pipe(
              v.string(),
              v.description(
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
              ),
            ),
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
            extras: ExtrasSchema,
          }),
        ),
        v.description('Message object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence/history',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    sValidator('param', v.object({ channel_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
    ),
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
