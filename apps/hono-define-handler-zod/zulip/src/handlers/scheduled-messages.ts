import { Hono } from 'hono'
import {
  getScheduledMessagesHandler,
  postScheduledMessagesHandler,
  deleteScheduledMessagesScheduledMessageIdHandler,
  patchScheduledMessagesScheduledMessageIdHandler,
} from '../routes'

export const scheduledMessagesHandler = new Hono()
  .get(
    '/scheduled_messages',
    getScheduledMessagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scheduled_messages',
    postScheduledMessagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scheduled_messages/:scheduled_message_id',
    deleteScheduledMessagesScheduledMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/scheduled_messages/:scheduled_message_id',
    patchScheduledMessagesScheduledMessageIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
