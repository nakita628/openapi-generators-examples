import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartGameSessionPlacementInputSchema,
  StartGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftStartGameSessionPlacement: t.procedure
    .input(StartGameSessionPlacementInputSchema)
    .output(StartGameSessionPlacementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
