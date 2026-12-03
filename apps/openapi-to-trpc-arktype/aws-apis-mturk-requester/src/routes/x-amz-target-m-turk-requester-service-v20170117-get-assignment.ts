import { initTRPC, TRPCError } from '@trpc/server'
import { GetAssignmentRequestSchema, GetAssignmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetAssignmentRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetAssignment: t.procedure
    .input(GetAssignmentRequestSchema)
    .output(GetAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
