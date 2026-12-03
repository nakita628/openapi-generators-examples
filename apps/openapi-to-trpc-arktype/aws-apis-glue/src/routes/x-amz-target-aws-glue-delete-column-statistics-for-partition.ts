import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteColumnStatisticsForPartitionRequestSchema,
  DeleteColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueDeleteColumnStatisticsForPartition: t.procedure
    .input(DeleteColumnStatisticsForPartitionRequestSchema)
    .output(DeleteColumnStatisticsForPartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
