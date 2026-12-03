import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MessageSchema, ExtrasSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels/:channel_id/messages',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/messages',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    sValidator('json', MessageSchema),
    sValidator(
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
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence/history',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    sValidator('param', type({ channel_id: 'string' })),
    sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    sValidator(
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
    sValidator('header', type({ 'x-ably-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
