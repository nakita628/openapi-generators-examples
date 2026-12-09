import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    sValidator(
      'query',
      v.partial(
        v.object({
          match: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          match_urlpattern: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          last_event_id: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'last-event-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    sValidator(
      'form',
      v.object({
        topic: v.pipe(
          v.string(),
          v.description('The IRI of the updated topic. Exactly one topic field is allowed.'),
        ),
        data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
        private: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                description:
                  'To mark an update as private. If not provided, this update will be public.',
                type: 'boolean',
              }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.description(
              'To mark an update as private. If not provided, this update will be public.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
            ),
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
        ),
        retry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                description: "The SSE's `retry` property (the reconnection time).",
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description("The SSE's `retry` property (the reconnection time)."),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    sValidator('param', v.object({ match_type: v.string(), match: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    sValidator(
      'param',
      v.object({ match_type: v.string(), match: v.string(), subscriber: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
