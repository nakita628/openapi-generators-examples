import { Hono } from 'hono'
import { postChatDeleteScheduledMessageHandler } from '../routes'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  postChatDeleteScheduledMessageHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
