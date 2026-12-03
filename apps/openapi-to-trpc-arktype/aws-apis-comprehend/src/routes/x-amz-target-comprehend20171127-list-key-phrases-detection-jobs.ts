import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  KeyPhrasesDetectionJobFilterSchema,
  ListKeyPhrasesDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListKeyPhrasesDetectionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(KeyPhrasesDetectionJobFilterSchema).and(
          type('unknown').describe(
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListKeyPhrasesDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
