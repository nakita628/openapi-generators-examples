import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRemediationExceptionsRequestSchema,
  PutRemediationExceptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRemediationExceptions: t.procedure
    .input(PutRemediationExceptionsRequestSchema)
    .output(PutRemediationExceptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
