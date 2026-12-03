import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionChangeMessageVisibilityBatchRouter = t.router({
  postActionChangeMessageVisibilityBatch: t.procedure
    .input(type({ Action: "'ChangeMessageVisibilityBatch'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
