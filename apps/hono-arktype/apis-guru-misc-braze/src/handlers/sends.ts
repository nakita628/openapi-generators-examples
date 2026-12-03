import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  sValidator(
    'query',
    type({
      'campaign_id?': 'string',
      'send_id?': 'string',
      'length?': 'string',
      'ending_at?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
