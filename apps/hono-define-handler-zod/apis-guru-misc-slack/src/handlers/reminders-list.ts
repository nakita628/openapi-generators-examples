import { Hono } from 'hono'
import { getRemindersListHandler } from '../routes'

export const remindersListHandler = new Hono().get(
  '/reminders.list',
  getRemindersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
