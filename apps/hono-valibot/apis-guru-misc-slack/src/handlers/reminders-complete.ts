import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        reminder: v.pipe(
          v.string(),
          v.description('The ID of the reminder to be marked as complete'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
