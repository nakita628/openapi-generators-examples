import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAnomalyMonitorRequestSchema,
  DeleteAnomalyMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor: t.procedure
    .input(DeleteAnomalyMonitorRequestSchema)
    .output(DeleteAnomalyMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
