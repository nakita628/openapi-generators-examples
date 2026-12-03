import { Hono } from 'hono'
import { postPinChatMessageHandler } from '../routes'

export const pinChatMessageHandler = new Hono().post(
  '/pinChatMessage',
  postPinChatMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
