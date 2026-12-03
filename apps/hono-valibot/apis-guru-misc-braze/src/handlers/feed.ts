import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/details',
    sValidator(
      'query',
      v.partial(
        v.object({
          card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          include_archived: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
