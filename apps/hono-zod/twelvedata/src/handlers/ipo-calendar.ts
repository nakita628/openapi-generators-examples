import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipoCalendarHandler = new Hono().get(
  '/ipo_calendar',
  sValidator(
    'query',
    z.object({
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
