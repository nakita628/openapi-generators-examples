import { Hono } from 'hono'
import { getAccountsAccountIdConversationsConversationIdMessagesHandler } from '../routes'

export const accountsHandler = new Hono().get(
  '/accounts/:account_id/conversations/:conversation_id/messages',
  getAccountsAccountIdConversationsConversationIdMessagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
