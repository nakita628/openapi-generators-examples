import { Hono } from 'hono'
import { postUnpinChatMessageHandler } from '../routes'

export const unpinChatMessageHandler = new Hono().post(
  '/unpinChatMessage',
  postUnpinChatMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
