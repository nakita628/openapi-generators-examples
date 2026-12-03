import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  sValidator('query', v.partial(v.object({ token: v.string(), reminder: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
