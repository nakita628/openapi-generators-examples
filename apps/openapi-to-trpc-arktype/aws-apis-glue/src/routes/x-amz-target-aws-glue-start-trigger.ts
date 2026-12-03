import { initTRPC, TRPCError } from '@trpc/server'
import { StartTriggerRequestSchema, StartTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartTriggerRouter = t.router({
  postXAmzTargetAWSGlueStartTrigger: t.procedure
    .input(StartTriggerRequestSchema)
    .output(StartTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
