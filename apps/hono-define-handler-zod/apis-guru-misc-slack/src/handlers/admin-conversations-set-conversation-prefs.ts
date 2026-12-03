import { Hono } from 'hono'
import { postAdminConversationsSetConversationPrefsHandler } from '../routes'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  postAdminConversationsSetConversationPrefsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
