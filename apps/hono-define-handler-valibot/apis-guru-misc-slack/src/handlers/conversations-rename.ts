import { Hono } from 'hono'
import { postConversationsRenameHandler } from '../routes'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  postConversationsRenameHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
