import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobRunRequestSchema, GetJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRunRouter = t.router({
  postXAmzTargetAWSGlueGetJobRun: t.procedure
    .input(GetJobRunRequestSchema)
    .output(GetJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
