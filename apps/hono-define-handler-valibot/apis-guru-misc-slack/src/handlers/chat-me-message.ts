import { Hono } from 'hono'
import { postChatMeMessageHandler } from '../routes'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  postChatMeMessageHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
