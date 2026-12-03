import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAnomalyMonitorRequestSchema,
  CreateAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor: t.procedure
    .input(CreateAnomalyMonitorRequestSchema)
    .output(CreateAnomalyMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
