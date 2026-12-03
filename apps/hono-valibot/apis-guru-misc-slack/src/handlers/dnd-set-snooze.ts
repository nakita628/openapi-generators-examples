import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dndSetSnoozeHandler = new Hono().post(
  '/dnd.setSnooze',
  sValidator(
    'form',
    v.object({
      num_minutes: v.pipe(
        v.string(),
        v.description('Number of minutes, from now, to snooze until.'),
      ),
      token: v.pipe(v.string(), v.description('Authentication token. Requires scope: `dnd:write`')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
