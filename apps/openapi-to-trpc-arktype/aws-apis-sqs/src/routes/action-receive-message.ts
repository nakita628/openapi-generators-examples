import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReceiveMessageRouter = t.router({
  postActionReceiveMessage: t.procedure
    .input(type({ Action: "'ReceiveMessage'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
