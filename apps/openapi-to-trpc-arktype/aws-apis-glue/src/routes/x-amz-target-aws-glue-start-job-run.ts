import { initTRPC, TRPCError } from '@trpc/server'
import { StartJobRunRequestSchema, StartJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartJobRunRouter = t.router({
  postXAmzTargetAWSGlueStartJobRun: t.procedure
    .input(StartJobRunRequestSchema)
    .output(StartJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
