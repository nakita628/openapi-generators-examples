import { initTRPC, TRPCError } from '@trpc/server'
import { GetCostForecastRequestSchema, GetCostForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostForecastRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostForecast: t.procedure
    .input(GetCostForecastRequestSchema)
    .output(GetCostForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
