import { Hono } from 'hono'
import { postUnpinAllChatMessagesHandler } from '../routes'

export const unpinAllChatMessagesHandler = new Hono().post(
  '/unpinAllChatMessages',
  postUnpinAllChatMessagesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
