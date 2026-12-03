import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remindersListHandler = new Hono().get(
  '/reminders.list',
  sValidator('query', v.partial(v.object({ token: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
