import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListBatchSegmentJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListBatchSegmentJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListBatchSegmentJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'solutionVersionArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
          ),
        ),
      }),
    )
    .output(ListBatchSegmentJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
