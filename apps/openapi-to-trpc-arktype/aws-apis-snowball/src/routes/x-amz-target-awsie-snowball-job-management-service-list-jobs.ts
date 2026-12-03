import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListJobsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListJobs: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
