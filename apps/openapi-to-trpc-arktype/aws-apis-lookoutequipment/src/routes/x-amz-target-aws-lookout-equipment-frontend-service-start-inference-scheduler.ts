import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartInferenceSchedulerRequestSchema,
  StartInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler: t.procedure
    .input(StartInferenceSchedulerRequestSchema)
    .output(StartInferenceSchedulerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
