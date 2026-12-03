import { Hono } from 'hono'
import { postChatDeleteHandler } from '../routes'

export const chatDeleteHandler = new Hono().post(
  '/chat.delete',
  postChatDeleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
