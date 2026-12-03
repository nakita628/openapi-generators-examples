import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteJobRequestSchema, DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteJobRouter = t.router({
  postXAmzTargetAWSGlueDeleteJob: t.procedure
    .input(DeleteJobRequestSchema)
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
