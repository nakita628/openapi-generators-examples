import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListLineageGroupsResponseSchema,
  SortLineageGroupsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLineageGroupsRouter = t.router({
  postXAmzTargetSageMakerListLineageGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A timestamp to filter against lineage groups created after a certain point in time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A timestamp to filter against lineage groups created before a certain point in time.',
          ),
        ),
        'SortBy?': type(SortLineageGroupsBySchema).and(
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
    .output(ListLineageGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
