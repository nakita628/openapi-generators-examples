import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      type({
        topic: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'Last-Event-ID?': 'string',
      }),
    ),
    sValidator('header', type({ 'last-event-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    sValidator(
      'form',
      type({
        data: type('string').describe('The content of the new version of this topic.'),
        'id?': type('string').describe(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('To mark an update as private. If not provided, this update will be public.'),
        'retry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe("The SSE's `retry` property (the reconnection time)."),
        topic: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          ),
        'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    sValidator('param', type({ topic: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    sValidator('param', type({ topic: 'string', subscriber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
