import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  sValidator('query', type({ 'token?': 'string', 'reminder?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
