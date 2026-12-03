import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteScalingPlanRequestSchema, DeleteScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan: t.procedure
    .input(DeleteScalingPlanRequestSchema)
    .output(DeleteScalingPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
