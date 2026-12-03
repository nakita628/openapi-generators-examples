import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAssessmentRunRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentRun: t.procedure
    .input(DeleteAssessmentRunRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
