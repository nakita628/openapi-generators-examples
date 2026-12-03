import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobsRouter = t.router({
  postXAmzTargetAWSGlueGetJobs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
