import { Hono } from 'hono'
import { postMessagesHandler } from '../routes'

export const messagesHandler = new Hono().post(
  '/messages',
  postMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
