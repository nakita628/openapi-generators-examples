import { initTRPC, TRPCError } from '@trpc/server'
import { StopAutoMLJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerStopAutoMLJob: t.procedure
    .input(StopAutoMLJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
