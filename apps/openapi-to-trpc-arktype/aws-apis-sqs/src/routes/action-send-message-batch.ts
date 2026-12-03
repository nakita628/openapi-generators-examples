import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSendMessageBatchRouter = t.router({
  postActionSendMessageBatch: t.procedure
    .input(type({ Action: "'SendMessageBatch'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
