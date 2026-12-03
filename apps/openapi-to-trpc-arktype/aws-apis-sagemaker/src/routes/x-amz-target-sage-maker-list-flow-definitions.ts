import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFlowDefinitionsResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListFlowDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListFlowDefinitions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only flow definitions that were created before the specified timestamp.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
          ),
        ),
      }),
    )
    .output(ListFlowDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
