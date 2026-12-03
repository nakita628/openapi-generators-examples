import { initTRPC, TRPCError } from '@trpc/server'
import { CancelReplayRequestSchema, CancelReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCancelReplayRouter = t.router({
  postXAmzTargetAWSEventsCancelReplay: t.procedure
    .input(CancelReplayRequestSchema)
    .output(CancelReplayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
