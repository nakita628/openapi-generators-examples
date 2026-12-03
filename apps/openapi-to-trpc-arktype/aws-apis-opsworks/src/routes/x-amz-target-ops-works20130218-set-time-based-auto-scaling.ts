import { initTRPC, TRPCError } from '@trpc/server'
import { SetTimeBasedAutoScalingRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218SetTimeBasedAutoScalingRouter = t.router({
  postXAmzTargetOpsWorks20130218SetTimeBasedAutoScaling: t.procedure
    .input(SetTimeBasedAutoScalingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
