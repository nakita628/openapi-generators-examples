import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMonitoringAlertRequestSchema,
  UpdateMonitoringAlertResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateMonitoringAlertRouter = t.router({
  postXAmzTargetSageMakerUpdateMonitoringAlert: t.procedure
    .input(UpdateMonitoringAlertRequestSchema)
    .output(UpdateMonitoringAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
