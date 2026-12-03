import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const exchangeScheduleHandler = new Hono().get(
  '/exchange_schedule',
  sValidator(
    'query',
    v.partial(
      v.object({
        mic_name: v.string(),
        mic_code: v.string(),
        country: v.string(),
        date: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
