import { Hono } from 'hono'
import { postChatScheduleMessageHandler } from '../routes'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  postChatScheduleMessageHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
