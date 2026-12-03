import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntitiesDetectionJobFilterSchema,
  ListEntitiesDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntitiesDetectionJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListEntitiesDetectionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(EntitiesDetectionJobFilterSchema).and(
          type('unknown').describe(
            'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListEntitiesDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
