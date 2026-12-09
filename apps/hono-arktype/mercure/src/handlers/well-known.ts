import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      type({
        'match?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'match_urlpattern?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'last_event_id?': 'string',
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
        topic: type('string').describe(
          'The IRI of the updated topic. Exactly one topic field is allowed.',
        ),
        data: type('string').describe('The content of the new version of this topic.'),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('To mark an update as private. If not provided, this update will be public.'),
        'id?': type('string').describe(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
        'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
        'retry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe("The SSE's `retry` property (the reconnection time)."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    sValidator('param', type({ match_type: 'string', match: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    sValidator('param', type({ match_type: 'string', match: 'string', subscriber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
