import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsLeaveRouter = t.router({
  postConversationsLeave: t.procedure
    .output(
      type({ 'not_in_channel?': 'true', ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from conversations.leave method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
