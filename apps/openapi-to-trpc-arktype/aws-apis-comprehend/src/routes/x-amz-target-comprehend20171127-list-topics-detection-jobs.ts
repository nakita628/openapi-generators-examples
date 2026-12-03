import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTopicsDetectionJobsResponseSchema,
  TopicsDetectionJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListTopicsDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListTopicsDetectionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(TopicsDetectionJobFilterSchema).and(
          type('unknown').describe(
            'Filters the jobs that are returned. Jobs can be filtered on their name, status, or the date and time that they were submitted. You can set only one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListTopicsDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
