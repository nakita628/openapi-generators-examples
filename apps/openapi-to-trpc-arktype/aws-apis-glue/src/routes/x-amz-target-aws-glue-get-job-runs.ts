import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetJobRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRunsRouter = t.router({
  postXAmzTargetAWSGlueGetJobRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobName: type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the job definition for which to retrieve all job runs.',
          ),
        ),
      }),
    )
    .output(GetJobRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
