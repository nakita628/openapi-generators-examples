import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobReferenceCodeContainsSchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamSortByOptionsSchema,
  SortOrderSchema,
  TimestampSchema,
  WorkteamArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLabelingJobsForWorkteamRouter = t.router({
  postXAmzTargetSageMakerListLabelingJobsForWorkteam: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WorkteamArn: type(WorkteamArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the work team for which you want to see labeling jobs for.',
          ),
        ),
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
        'JobReferenceCodeContains?': type(JobReferenceCodeContainsSchema).and(
          type('unknown').describe(
            'A filter the limits jobs to only the ones whose job reference code contains the specified string.',
          ),
        ),
        'SortBy?': type(ListLabelingJobsForWorkteamSortByOptionsSchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListLabelingJobsForWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
