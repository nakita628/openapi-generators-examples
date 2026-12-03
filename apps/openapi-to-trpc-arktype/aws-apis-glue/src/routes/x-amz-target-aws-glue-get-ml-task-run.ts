import { initTRPC, TRPCError } from '@trpc/server'
import { GetMLTaskRunRequestSchema, GetMLTaskRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTaskRunRouter = t.router({
  postXAmzTargetAWSGlueGetMLTaskRun: t.procedure
    .input(GetMLTaskRunRequestSchema)
    .output(GetMLTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
