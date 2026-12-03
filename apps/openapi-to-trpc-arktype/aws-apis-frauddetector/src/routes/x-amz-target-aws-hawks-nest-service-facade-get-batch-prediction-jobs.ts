import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetBatchPredictionJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'jobId?': type(IdentifierSchema).and(
          type('unknown').describe('The batch prediction job for which to get the details.'),
        ),
      }),
    )
    .output(GetBatchPredictionJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
