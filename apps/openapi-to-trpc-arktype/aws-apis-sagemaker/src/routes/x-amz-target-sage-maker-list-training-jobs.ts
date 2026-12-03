import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTrainingJobsResponseSchema,
  NameContainsSchema,
  SortBySchema,
  SortOrderSchema,
  TimestampSchema,
  TrainingJobStatusSchema,
  WarmPoolResourceStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrainingJobsRouter = t.router({
  postXAmzTargetSageMakerListTrainingJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only training jobs created after the specified time (timestamp).',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only training jobs created before the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only training jobs modified after the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only training jobs modified before the specified time (timestamp).',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A string in the training job name. This filter returns only training jobs whose name contains the specified string.',
          ),
        ),
        'StatusEquals?': type(TrainingJobStatusSchema).and(
          type('unknown').describe(
            'A filter that retrieves only training jobs with a specific status.',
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
        'WarmPoolStatusEquals?': type(WarmPoolResourceStatusSchema).and(
          type('unknown').describe(
            'A filter that retrieves only training jobs with a specific warm pool status.',
          ),
        ),
      }),
    )
    .output(ListTrainingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
