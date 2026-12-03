import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesScheduledBroadcasts: t.procedure.input(type({ 'end_time?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
