import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    sValidator(
      'query',
      v.partial(
        v.object({
          start_date: v.pipe(v.string(), v.metadata({ examples: ['2019-01-01'] })),
          end_date: v.pipe(v.string(), v.metadata({ examples: ['2019-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/unsubscribes',
    sValidator(
      'query',
      v.partial(
        v.object({
          start_date: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] })),
          end_date: v.pipe(v.string(), v.metadata({ examples: ['2020-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
