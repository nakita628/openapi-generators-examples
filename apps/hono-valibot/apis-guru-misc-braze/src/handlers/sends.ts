import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  sValidator(
    'query',
    v.partial(
      v.object({
        campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
        send_id: v.pipe(v.string(), v.metadata({ examples: ['{{send_identifier}}'] })),
        length: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
        ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
