import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccuracyMetricsRequestSchema, GetAccuracyMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastGetAccuracyMetricsRouter = t.router({
  postXAmzTargetAmazonForecastGetAccuracyMetrics: t.procedure
    .input(GetAccuracyMetricsRequestSchema)
    .output(GetAccuracyMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
