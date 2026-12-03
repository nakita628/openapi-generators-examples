import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exchangeScheduleHandler = new Hono().get(
  '/exchange_schedule',
  sValidator(
    'query',
    z.object({
      mic_name: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      date: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
