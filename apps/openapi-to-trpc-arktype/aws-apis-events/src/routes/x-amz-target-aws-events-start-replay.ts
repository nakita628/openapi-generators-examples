import { initTRPC, TRPCError } from '@trpc/server'
import { StartReplayRequestSchema, StartReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsStartReplayRouter = t.router({
  postXAmzTargetAWSEventsStartReplay: t.procedure
    .input(StartReplayRequestSchema)
    .output(StartReplayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
