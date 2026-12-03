import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAssessmentTargetRequestSchema,
  CreateAssessmentTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceCreateAssessmentTarget: t.procedure
    .input(CreateAssessmentTargetRequestSchema)
    .output(CreateAssessmentTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
