import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMonitoringScheduleRequestSchema,
  CreateMonitoringScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateMonitoringScheduleRouter = t.router({
  postXAmzTargetSageMakerCreateMonitoringSchedule: t.procedure
    .input(CreateMonitoringScheduleRequestSchema)
    .output(CreateMonitoringScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
