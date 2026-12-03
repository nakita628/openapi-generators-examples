import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversationMessagesSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(type({ account_id: 'number.integer', conversation_id: 'number' }))
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
