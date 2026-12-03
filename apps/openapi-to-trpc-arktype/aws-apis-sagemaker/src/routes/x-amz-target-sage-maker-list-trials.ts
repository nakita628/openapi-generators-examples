import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExperimentEntityNameSchema,
  ListTrialsResponseSchema,
  SortOrderSchema,
  SortTrialsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrialsRouter = t.router({
  postXAmzTargetSageMakerListTrials: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ExperimentName?': type(ExperimentEntityNameSchema).and(
          type('unknown').describe(
            'A filter that returns only trials that are part of the specified experiment.',
          ),
        ),
        'TrialComponentName?': type(ExperimentEntityNameSchema).and(
          type('unknown').describe(
            'A filter that returns only trials that are associated with the specified trial component.',
          ),
        ),
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only trials created after the specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only trials created before the specified time.',
          ),
        ),
        'SortBy?': type(SortTrialsBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
        ),
      }),
    )
    .output(ListTrialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
