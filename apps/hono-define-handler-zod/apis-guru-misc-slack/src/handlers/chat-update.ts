import { Hono } from 'hono'
import { postChatUpdateHandler } from '../routes'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  postChatUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
