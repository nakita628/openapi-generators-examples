import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeScalingPlansRequestSchema,
  DescribeScalingPlansResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans: t.procedure
    .input(DescribeScalingPlansRequestSchema)
    .output(DescribeScalingPlansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
