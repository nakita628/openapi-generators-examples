import { initTRPC, TRPCError } from '@trpc/server'
import { ApproveAssignmentRequestSchema, ApproveAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignment: t.procedure
    .input(ApproveAssignmentRequestSchema)
    .output(ApproveAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
