import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipoCalendarHandler = new Hono().get(
  '/ipo_calendar',
  sValidator(
    'query',
    type({
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
