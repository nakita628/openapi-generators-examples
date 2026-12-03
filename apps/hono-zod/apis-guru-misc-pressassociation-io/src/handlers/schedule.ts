import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scheduleHandler = new Hono().get(
  '/schedule',
  sValidator(
    'query',
    z.object({
      channelId: z.string(),
      start: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00'),
      end: z
        .string()
        .regex(/date-time/)
        .default('2015-05-06T00:00:00')
        .exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
