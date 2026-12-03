import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListBatchInferenceJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchInferenceJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchInferenceJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'solutionVersionArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
          ),
        ),
      }),
    )
    .output(ListBatchInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
