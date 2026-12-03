import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  sValidator(
    'json',
    z.object({
      schedule: z.string(),
      timezone: z.string(),
      cron_version: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
