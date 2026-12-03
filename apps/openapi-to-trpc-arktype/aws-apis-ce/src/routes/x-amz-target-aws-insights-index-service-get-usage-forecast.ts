import { initTRPC, TRPCError } from '@trpc/server'
import { GetUsageForecastRequestSchema, GetUsageForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetUsageForecastRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetUsageForecast: t.procedure
    .input(GetUsageForecastRequestSchema)
    .output(GetUsageForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
