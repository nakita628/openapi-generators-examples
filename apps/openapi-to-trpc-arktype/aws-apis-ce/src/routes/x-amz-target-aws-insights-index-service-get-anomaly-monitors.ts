import { initTRPC, TRPCError } from '@trpc/server'
import { GetAnomalyMonitorsRequestSchema, GetAnomalyMonitorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors: t.procedure
    .input(GetAnomalyMonitorsRequestSchema)
    .output(GetAnomalyMonitorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
