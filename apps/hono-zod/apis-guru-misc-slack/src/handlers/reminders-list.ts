import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remindersListHandler = new Hono().get(
  '/reminders.list',
  sValidator('query', z.object({ token: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
