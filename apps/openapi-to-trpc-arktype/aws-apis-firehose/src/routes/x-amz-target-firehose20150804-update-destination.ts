import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDestinationInputSchema, UpdateDestinationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804UpdateDestinationRouter = t.router({
  postXAmzTargetFirehose20150804UpdateDestination: t.procedure
    .input(UpdateDestinationInputSchema)
    .output(UpdateDestinationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
