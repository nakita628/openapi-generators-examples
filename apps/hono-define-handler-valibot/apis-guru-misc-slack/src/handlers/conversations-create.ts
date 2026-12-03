import { Hono } from 'hono'
import { postConversationsCreateHandler } from '../routes'

export const conversationsCreateHandler = new Hono().post(
  '/conversations.create',
  postConversationsCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
