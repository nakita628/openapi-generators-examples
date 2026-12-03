import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDestinationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteDestinationRouter = t.router({
  postXAmzTargetLogs20140328DeleteDestination: t.procedure
    .input(DeleteDestinationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
