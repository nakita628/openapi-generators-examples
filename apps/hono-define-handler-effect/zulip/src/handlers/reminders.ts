import { Hono } from 'hono'
import {
  getRemindersHandler,
  postRemindersHandler,
  deleteRemindersReminderIdHandler,
} from '../routes'

export const remindersHandler = new Hono()
  .get(
    '/reminders',
    getRemindersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reminders',
    postRemindersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reminders/:reminder_id',
    deleteRemindersReminderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
