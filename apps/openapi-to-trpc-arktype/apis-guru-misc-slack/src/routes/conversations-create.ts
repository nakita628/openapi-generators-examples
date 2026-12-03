import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsCreateRouter = t.router({
  postConversationsCreate: t.procedure
    .output(
      type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response conversations.create method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
