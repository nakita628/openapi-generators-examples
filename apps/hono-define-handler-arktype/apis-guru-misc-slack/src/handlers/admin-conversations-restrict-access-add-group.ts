import { Hono } from 'hono'
import { postAdminConversationsRestrictAccessAddGroupHandler } from '../routes'

export const adminConversationsRestrictAccessAddGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.addGroup',
  postAdminConversationsRestrictAccessAddGroupHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
