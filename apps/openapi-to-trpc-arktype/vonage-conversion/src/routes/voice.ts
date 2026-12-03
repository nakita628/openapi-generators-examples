import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(type({ 'message-id': 'string', delivered: 'true | false | 0 | 1', timestamp: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
