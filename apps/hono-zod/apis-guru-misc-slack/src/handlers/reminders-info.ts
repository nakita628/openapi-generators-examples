import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  sValidator(
    'query',
    z.object({ token: z.string().exactOptional(), reminder: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
