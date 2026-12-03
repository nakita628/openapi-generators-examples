import { Hono } from 'hono'
import { postChatPostMessageHandler } from '../routes'

export const chatPostMessageHandler = new Hono().post(
  '/chat.postMessage',
  postChatPostMessageHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
