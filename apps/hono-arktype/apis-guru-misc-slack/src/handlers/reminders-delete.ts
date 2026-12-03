import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remindersDeleteHandler = new Hono().post(
  '/reminders.delete',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'reminder?': type('string').describe('The ID of the reminder') })),
  (c) => { throw new Error('Not implemented') },
)
