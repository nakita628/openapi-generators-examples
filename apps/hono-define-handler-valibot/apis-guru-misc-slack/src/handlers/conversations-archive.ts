import { Hono } from 'hono'
import { postConversationsArchiveHandler } from '../routes'

export const conversationsArchiveHandler = new Hono().post(
  '/conversations.archive',
  postConversationsArchiveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
