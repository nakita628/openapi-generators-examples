import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      v.object({
        topic: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'Last-Event-ID': v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'last-event-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    sValidator(
      'form',
      v.object({
        data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
            ),
          ),
        ),
        private: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'To mark an update as private. If not provided, this update will be public.',
            ),
          ),
        ),
        retry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description("The SSE's `retry` property (the reconnection time)."),
          ),
        ),
        topic: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    sValidator('param', v.object({ topic: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    sValidator('param', v.object({ topic: v.string(), subscriber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
