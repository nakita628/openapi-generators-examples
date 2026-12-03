import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSetConversationPrefsRouter = t.router({
  postAdminConversationsSetConversationPrefs: t.procedure
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response of admin.conversations.setConversationPrefs',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
