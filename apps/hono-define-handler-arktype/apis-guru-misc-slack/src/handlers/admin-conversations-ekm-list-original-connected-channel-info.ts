import { Hono } from 'hono'
import { getAdminConversationsEkmListOriginalConnectedChannelInfoHandler } from '../routes'

export const adminConversationsEkmListOriginalConnectedChannelInfoHandler = new Hono().get(
  '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
  getAdminConversationsEkmListOriginalConnectedChannelInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
