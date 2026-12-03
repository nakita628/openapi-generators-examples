import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetPartitionRequestSchema, BatchGetPartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetPartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchGetPartition: t.procedure
    .input(BatchGetPartitionRequestSchema)
    .output(BatchGetPartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
