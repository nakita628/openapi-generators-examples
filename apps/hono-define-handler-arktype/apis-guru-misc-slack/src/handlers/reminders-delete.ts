import { Hono } from 'hono'
import { postRemindersDeleteHandler } from '../routes'

export const remindersDeleteHandler = new Hono().post(
  '/reminders.delete',
  postRemindersDeleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
