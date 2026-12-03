import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAssessmentTargetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentTarget: t.procedure
    .input(DeleteAssessmentTargetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
