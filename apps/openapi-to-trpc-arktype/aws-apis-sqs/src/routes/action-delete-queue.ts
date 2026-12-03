import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteQueueRouter = t.router({
  postActionDeleteQueue: t.procedure
    .input(type({ Action: "'DeleteQueue'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
