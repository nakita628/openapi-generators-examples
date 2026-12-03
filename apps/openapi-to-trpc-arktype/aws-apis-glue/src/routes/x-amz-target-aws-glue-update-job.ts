import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateJobRequestSchema, UpdateJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateJobRouter = t.router({
  postXAmzTargetAWSGlueUpdateJob: t.procedure
    .input(UpdateJobRequestSchema)
    .output(UpdateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
