import { Hono } from 'hono'
import { postRemindersAddHandler } from '../routes'

export const remindersAddHandler = new Hono().post(
  '/reminders.add',
  postRemindersAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
