import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/user',
    sValidator('query', v.object({ broadcaster_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
