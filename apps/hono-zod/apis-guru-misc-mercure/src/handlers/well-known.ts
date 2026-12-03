import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      z.object({
        topic: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'Last-Event-ID': z.string().exactOptional(),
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
        data: z.string().meta({ description: 'The content of the new version of this topic.' }),
        id: z
          .string()
          .meta({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          })
          .exactOptional(),
        private: z
          .stringbool()
          .meta({
            description:
              'To mark an update as private. If not provided, this update will be public.',
          })
          .exactOptional(),
        retry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: "The SSE's `retry` property (the reconnection time)." })
          .exactOptional(),
        topic: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          }),
        type: z
          .string()
          .meta({ description: "The SSE's `event` property (a specific event type)." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    sValidator('param', z.object({ topic: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    sValidator('param', z.object({ topic: z.string(), subscriber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
