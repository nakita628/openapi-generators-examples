import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ipoCalendarHandler = new Hono().get(
  '/ipo_calendar',
  sValidator(
    'query',
    v.partial(
      v.object({
        exchange: v.string(),
        mic_code: v.string(),
        country: v.string(),
        start_date: v.string(),
        end_date: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
