import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListModelsOutputSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelsRouter = t.router({
  postXAmzTargetSageMakerListModels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortBy?': type(ModelSortKeySchema).and(
          type('unknown').describe(
            'Sorts the list of results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(OrderKeySchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Descending</code>.',
          ),
        ),
        'NameContains?': type(ModelNameContainsSchema).and(
          type('unknown').describe(
            'A string in the model name. This filter returns only models whose name contains the specified string.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only models created before the specified time (timestamp).',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
          ),
        ),
      }),
    )
    .output(ListModelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
