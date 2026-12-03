import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EdgePackagingJobStatusSchema,
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEdgePackagingJobsRouter = t.router({
  postXAmzTargetSageMakerListEdgePackagingJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Select jobs where the job was created after specified time.'),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Select jobs where the job was created before specified time.'),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Select jobs where the job was updated after specified time.'),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Select jobs where the job was updated before specified time.'),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'Filter for jobs containing this name in their packaging job name.',
          ),
        ),
        'ModelNameContains?': type(NameContainsSchema).and(
          type('unknown').describe('Filter for jobs where the model name contains this string.'),
        ),
        'StatusEquals?': type(EdgePackagingJobStatusSchema).and(
          type('unknown').describe('The job status to filter for.'),
        ),
        'SortBy?': type(ListEdgePackagingJobsSortBySchema).and(
          type('unknown').describe('Use to specify what column to sort by.'),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('What direction to sort by.'),
        ),
      }),
    )
    .output(ListEdgePackagingJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
