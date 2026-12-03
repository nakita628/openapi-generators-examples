import { Hono } from 'hono'
import { postConversationsUnarchiveHandler } from '../routes'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  postConversationsUnarchiveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
