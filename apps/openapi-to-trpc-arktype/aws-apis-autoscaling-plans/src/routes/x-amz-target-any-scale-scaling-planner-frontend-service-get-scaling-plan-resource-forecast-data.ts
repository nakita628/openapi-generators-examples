import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetScalingPlanResourceForecastDataRequestSchema,
  GetScalingPlanResourceForecastDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataRouter =
  t.router({
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData:
      t.procedure
        .input(GetScalingPlanResourceForecastDataRequestSchema)
        .output(GetScalingPlanResourceForecastDataResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
