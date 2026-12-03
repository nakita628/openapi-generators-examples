import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPurgeQueueRouter = t.router({
  postActionPurgeQueue: t.procedure
    .input(type({ Action: "'PurgeQueue'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
