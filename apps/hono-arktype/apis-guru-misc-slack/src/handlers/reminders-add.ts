import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      text: type('string').describe('The content of the reminder'),
      time: type('string').describe(
        'When this reminder should happen: the Unix timestamp (up to five years from now), the number of seconds until the reminder (if within 24 hours), or a natural language description (Ex. "in 15 minutes," or "every Thursday")',
      ),
      'user?': type('string').describe(
        'The user who will receive the reminder. If no user is specified, the reminder will go to user who created it.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
