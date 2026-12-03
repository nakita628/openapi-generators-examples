import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remindersDeleteHandler = new Hono().post(
  '/reminders.delete',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      reminder: z.string().meta({ description: 'The ID of the reminder' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
