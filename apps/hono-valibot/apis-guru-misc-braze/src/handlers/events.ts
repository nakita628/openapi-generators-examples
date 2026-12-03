import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          event: v.pipe(v.string(), v.metadata({ examples: ['event_name'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['24'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['hour'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/list',
    sValidator(
      'query',
      v.partial(v.object({ page: v.pipe(v.string(), v.metadata({ examples: ['3'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
