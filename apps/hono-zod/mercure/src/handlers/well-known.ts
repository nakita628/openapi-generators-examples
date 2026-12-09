import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      z.object({
        match: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        match_urlpattern: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_event_id: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'last-event-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    sValidator(
      'form',
      z.object({
        topic: z
          .string()
          .meta({
            description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
          }),
        data: z.string().meta({ description: 'The content of the new version of this topic.' }),
        private: z
          .stringbool()
          .meta({
            description:
              'To mark an update as private. If not provided, this update will be public.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: "The SSE's `event` property (a specific event type)." })
          .exactOptional(),
        retry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: "The SSE's `retry` property (the reconnection time)." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    sValidator('param', z.object({ match_type: z.string(), match: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    sValidator(
      'param',
      z.object({ match_type: z.string(), match: z.string(), subscriber: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
