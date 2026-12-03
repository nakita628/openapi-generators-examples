import { Hono } from 'hono'
import { postGetChatHandler } from '../routes'

export const getChatHandler = new Hono().post(
  '/getChat',
  postGetChatHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
