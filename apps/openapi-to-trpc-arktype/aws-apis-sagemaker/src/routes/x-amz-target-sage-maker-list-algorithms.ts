import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlgorithmSortBySchema,
  CreationTimeSchema,
  ListAlgorithmsOutputSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAlgorithmsRouter = t.router({
  postXAmzTargetSageMakerListAlgorithms: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only algorithms created after the specified time (timestamp).',
          ),
        ),
        'CreationTimeBefore?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only algorithms created before the specified time (timestamp).',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
          ),
        ),
        'SortBy?': type(AlgorithmSortBySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for the results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListAlgorithmsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
