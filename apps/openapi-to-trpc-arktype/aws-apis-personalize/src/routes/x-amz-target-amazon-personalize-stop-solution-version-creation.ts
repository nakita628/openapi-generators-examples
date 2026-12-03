import { initTRPC, TRPCError } from '@trpc/server'
import { StopSolutionVersionCreationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStopSolutionVersionCreationRouter = t.router({
  postXAmzTargetAmazonPersonalizeStopSolutionVersionCreation: t.procedure
    .input(StopSolutionVersionCreationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
