import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApiDestinationRequestSchema,
  DeleteApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsDeleteApiDestination: t.procedure
    .input(DeleteApiDestinationRequestSchema)
    .output(DeleteApiDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
