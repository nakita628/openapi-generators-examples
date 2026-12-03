import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListExperimentsResponseSchema,
  SortExperimentsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListExperimentsRouter = t.router({
  postXAmzTargetSageMakerListExperiments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only experiments created after the specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only experiments created before the specified time.',
          ),
        ),
        'SortBy?': type(SortExperimentsBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
        ),
      }),
    )
    .output(ListExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
