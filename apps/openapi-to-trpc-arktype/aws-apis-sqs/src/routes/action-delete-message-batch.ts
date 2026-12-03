import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteMessageBatchRouter = t.router({
  postActionDeleteMessageBatch: t.procedure
    .input(type({ Action: "'DeleteMessageBatch'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
