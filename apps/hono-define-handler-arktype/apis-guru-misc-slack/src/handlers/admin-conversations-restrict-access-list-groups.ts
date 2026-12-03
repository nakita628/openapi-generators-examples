import { Hono } from 'hono'
import { getAdminConversationsRestrictAccessListGroupsHandler } from '../routes'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  getAdminConversationsRestrictAccessListGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
