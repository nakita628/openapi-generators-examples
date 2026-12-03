import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  sValidator(
    'form',
    type({
      num_minutes: type('string').describe('Number of minutes, from now, to snooze until.'),
      token: type('string').describe('Authentication token. Requires scope: `dnd:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
