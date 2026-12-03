import { initTRPC, TRPCError } from '@trpc/server'
import { GetDiscoverySummaryRequestSchema, GetDiscoverySummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary: t.procedure
    .input(GetDiscoverySummaryRequestSchema)
    .output(GetDiscoverySummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
