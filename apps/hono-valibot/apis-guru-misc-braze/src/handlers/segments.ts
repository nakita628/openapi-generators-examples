import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-27T23:59:59-5:00'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/details',
    sValidator(
      'query',
      v.partial(
        v.object({
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
