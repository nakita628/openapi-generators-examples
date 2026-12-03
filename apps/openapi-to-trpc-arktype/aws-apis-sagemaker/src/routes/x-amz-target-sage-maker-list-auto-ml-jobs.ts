import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoMLJobStatusSchema,
  AutoMLNameContainsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  ListAutoMLJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAutoMLJobsRouter = t.router({
  postXAmzTargetSageMakerListAutoMLJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Request a list of jobs, using a filter for time.'),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Request a list of jobs, using a filter for time.'),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Request a list of jobs, using a filter for time.'),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Request a list of jobs, using a filter for time.'),
        ),
        'NameContains?': type(AutoMLNameContainsSchema).and(
          type('unknown').describe('Request a list of jobs, using a search filter for name.'),
        ),
        'StatusEquals?': type(AutoMLJobStatusSchema).and(
          type('unknown').describe('Request a list of jobs, using a filter for status.'),
        ),
        'SortOrder?': type(AutoMLSortOrderSchema).and(
          type('unknown').describe(
            'The sort order for the results. The default is <code>Descending</code>.',
          ),
        ),
        'SortBy?': type(AutoMLSortBySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is <code>Name</code>.',
          ),
        ),
      }),
    )
    .output(ListAutoMLJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
