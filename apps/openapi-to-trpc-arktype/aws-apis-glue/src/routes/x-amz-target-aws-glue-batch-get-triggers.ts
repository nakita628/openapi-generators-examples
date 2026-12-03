import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetTriggersRequestSchema, BatchGetTriggersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetTriggersRouter = t.router({
  postXAmzTargetAWSGlueBatchGetTriggers: t.procedure
    .input(BatchGetTriggersRequestSchema)
    .output(BatchGetTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
