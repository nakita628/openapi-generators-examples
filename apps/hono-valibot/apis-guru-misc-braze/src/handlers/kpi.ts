import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-05:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
