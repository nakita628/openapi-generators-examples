import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetBatchImportJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'jobId?': type(IdentifierSchema).and(
          type('unknown').describe('The ID of the batch import job to get.'),
        ),
      }),
    )
    .output(GetBatchImportJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
