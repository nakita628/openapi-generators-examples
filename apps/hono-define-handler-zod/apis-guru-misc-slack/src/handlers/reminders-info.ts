import { Hono } from 'hono'
import { getRemindersInfoHandler } from '../routes'

export const remindersInfoHandler = new Hono().get(
  '/reminders.info',
  getRemindersInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
