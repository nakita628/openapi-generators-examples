import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remindersListHandler = new Hono().get(
  '/reminders.list',
  sValidator('query', type({ 'token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
