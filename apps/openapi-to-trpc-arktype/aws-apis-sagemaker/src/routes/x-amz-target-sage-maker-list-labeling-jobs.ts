import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LabelingJobStatusSchema,
  ListLabelingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLabelingJobsRouter = t.router({
  postXAmzTargetSageMakerListLabelingJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only labeling jobs created after the specified time (timestamp).',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only labeling jobs created before the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only labeling jobs modified after the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only labeling jobs modified before the specified time (timestamp).',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A string in the labeling job name. This filter returns only labeling jobs whose name contains the specified string.',
          ),
        ),
        'SortBy?': type(SortBySchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
        'StatusEquals?': type(LabelingJobStatusSchema).and(
          type('unknown').describe(
            'A filter that retrieves only labeling jobs with a specific status.',
          ),
        ),
      }),
    )
    .output(ListLabelingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
