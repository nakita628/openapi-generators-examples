import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompilationJobStatusSchema,
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListCompilationJobsResponseSchema,
  ListCompilationJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCompilationJobsRouter = t.router({
  postXAmzTargetSageMakerListCompilationJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns the model compilation jobs that were created after a specified time. ',
          ),
        ),
        'CreationTimeBefore?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns the model compilation jobs that were created before a specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(LastModifiedTimeSchema).and(
          type('unknown').describe(
            'A filter that returns the model compilation jobs that were modified after a specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(LastModifiedTimeSchema).and(
          type('unknown').describe(
            'A filter that returns the model compilation jobs that were modified before a specified time.',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A filter that returns the model compilation jobs whose name contains a specified string.',
          ),
        ),
        'StatusEquals?': type(CompilationJobStatusSchema).and(
          type('unknown').describe(
            'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
          ),
        ),
        'SortBy?': type(ListCompilationJobsSortBySchema).and(
          type('unknown').describe(
            'The field by which to sort results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListCompilationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
