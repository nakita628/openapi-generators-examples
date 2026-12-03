import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteMessageRouter = t.router({
  postActionDeleteMessage: t.procedure
    .input(type({ Action: "'DeleteMessage'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
