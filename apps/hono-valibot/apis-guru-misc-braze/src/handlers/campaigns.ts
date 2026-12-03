import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/details',
    sValidator(
      'query',
      v.partial(
        v.object({
          campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          include_archived: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
          'last_edit.time[gt]': v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
