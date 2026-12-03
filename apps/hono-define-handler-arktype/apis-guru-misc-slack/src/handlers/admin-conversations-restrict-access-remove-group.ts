import { Hono } from 'hono'
import { postAdminConversationsRestrictAccessRemoveGroupHandler } from '../routes'

export const adminConversationsRestrictAccessRemoveGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.removeGroup',
  postAdminConversationsRestrictAccessRemoveGroupHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
