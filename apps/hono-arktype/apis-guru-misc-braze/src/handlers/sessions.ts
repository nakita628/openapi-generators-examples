import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  sValidator(
    'query',
    type({
      'length?': 'string',
      'unit?': 'string',
      'ending_at?': 'string',
      'app_id?': 'string',
      'segment_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
