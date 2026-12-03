import { Hono } from 'hono'
import { postRemindersCompleteHandler } from '../routes'

export const remindersCompleteHandler = new Hono().post(
  '/reminders.complete',
  postRemindersCompleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
