import { initTRPC, TRPCError } from '@trpc/server'
import { CreateJobRequestSchema, CreateJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateJobRouter = t.router({
  postXAmzTargetAWSGlueCreateJob: t.procedure
    .input(CreateJobRequestSchema)
    .output(CreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
