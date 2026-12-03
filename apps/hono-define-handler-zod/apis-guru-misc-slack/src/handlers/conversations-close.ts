import { Hono } from 'hono'
import { postConversationsCloseHandler } from '../routes'

export const conversationsCloseHandler = new Hono().post(
  '/conversations.close',
  postConversationsCloseHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
