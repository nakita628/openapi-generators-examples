import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopGameSessionPlacementInputSchema,
  StopGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStopGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftStopGameSessionPlacement: t.procedure
    .input(StopGameSessionPlacementInputSchema)
    .output(StopGameSessionPlacementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
