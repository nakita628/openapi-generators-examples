import { initTRPC, TRPCError } from '@trpc/server'
import { StartAssessmentRunRequestSchema, StartAssessmentRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceStartAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceStartAssessmentRun: t.procedure
    .input(StartAssessmentRunRequestSchema)
    .output(StartAssessmentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
