import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventsDetectionJobFilterSchema,
  ListEventsDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEventsDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListEventsDetectionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(EventsDetectionJobFilterSchema).and(
          type('unknown').describe(
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListEventsDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
