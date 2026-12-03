import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'reminder?': type('string').describe('The ID of the reminder to be marked as complete'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
