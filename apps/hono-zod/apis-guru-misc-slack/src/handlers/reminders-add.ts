import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      text: z.string().meta({ description: 'The content of the reminder' }),
      time: z
        .string()
        .meta({
          description:
            'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
        }),
      user: z
        .string()
        .meta({
          description:
            'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
