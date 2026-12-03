import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateGameSessionQueueInputSchema,
  UpdateGameSessionQueueOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateGameSessionQueueRouter = t.router({
  postXAmzTargetGameLiftUpdateGameSessionQueue: t.procedure
    .input(UpdateGameSessionQueueInputSchema)
    .output(UpdateGameSessionQueueOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
