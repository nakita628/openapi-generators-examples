import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateColumnStatisticsForPartitionRequestSchema,
  UpdateColumnStatisticsForPartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateColumnStatisticsForPartitionRouter = t.router({
  postXAmzTargetAWSGlueUpdateColumnStatisticsForPartition: t.procedure
    .input(UpdateColumnStatisticsForPartitionRequestSchema)
    .output(UpdateColumnStatisticsForPartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
