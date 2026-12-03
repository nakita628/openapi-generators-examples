import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  sValidator(
    'query',
    v.partial(
      v.object({
        length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
        unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
        ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
        app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
