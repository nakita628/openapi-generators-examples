import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CodeRepositoryNameContainsSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CreationTimeSchema,
  ListCodeRepositoriesOutputSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCodeRepositoriesRouter = t.router({
  postXAmzTargetSageMakerListCodeRepositories: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only Git repositories that were created after the specified time.',
          ),
        ),
        'CreationTimeBefore?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only Git repositories that were created before the specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Git repositories that were last modified after the specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Git repositories that were last modified before the specified time.',
          ),
        ),
        'NameContains?': type(CodeRepositoryNameContainsSchema).and(
          type('unknown').describe(
            'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
          ),
        ),
        'SortBy?': type(CodeRepositorySortBySchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>Name</code>.',
          ),
        ),
        'SortOrder?': type(CodeRepositorySortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListCodeRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
