import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListProcessingJobsResponseSchema,
  ProcessingJobStatusSchema,
  SortBySchema,
  SortOrderSchema,
  StringSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListProcessingJobsRouter = t.router({
  postXAmzTargetSageMakerListProcessingJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only processing jobs created after the specified time.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only processing jobs created after the specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only processing jobs modified after the specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only processing jobs modified before the specified time.',
          ),
        ),
        'NameContains?': type(StringSchema).and(
          type('unknown').describe(
            'A string in the processing job name. This filter returns only processing jobs whose name contains the specified string.',
          ),
        ),
        'StatusEquals?': type(ProcessingJobStatusSchema).and(
          type('unknown').describe(
            'A filter that retrieves only processing jobs with a specific status.',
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
      }),
    )
    .output(ListProcessingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
