import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRemediationExceptionsRequestSchema,
  DeleteRemediationExceptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRemediationExceptions: t.procedure
    .input(DeleteRemediationExceptionsRequestSchema)
    .output(DeleteRemediationExceptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
