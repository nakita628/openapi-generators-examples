import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const messagesHandler = new Hono().get(
  '/messages/scheduled_broadcasts',
  sValidator(
    'query',
    z.object({
      end_time: z
        .string()
        .meta({ examples: ['2018-09-01T00:00:00-04:00'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
