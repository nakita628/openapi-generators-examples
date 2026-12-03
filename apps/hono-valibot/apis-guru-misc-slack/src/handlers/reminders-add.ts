import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      text: v.pipe(v.string(), v.description('The content of the reminder')),
      time: v.pipe(
        v.string(),
        v.description(
          'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
        ),
      ),
      user: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
