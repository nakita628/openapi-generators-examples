import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  sValidator(
    'param',
    z.object({
      eventId: z
        .string()
        .regex(/^evt-[0-9a-z]{20}$/)
        .meta({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
