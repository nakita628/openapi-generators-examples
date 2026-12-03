import { initTRPC, TRPCError } from '@trpc/server'
import { RejectAssignmentRequestSchema, RejectAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117RejectAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment: t.procedure
    .input(RejectAssignmentRequestSchema)
    .output(RejectAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
