import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAttackStatisticsRequestSchema,
  DescribeAttackStatisticsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeAttackStatisticsRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeAttackStatistics: t.procedure
    .input(DescribeAttackStatisticsRequestSchema)
    .output(DescribeAttackStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
