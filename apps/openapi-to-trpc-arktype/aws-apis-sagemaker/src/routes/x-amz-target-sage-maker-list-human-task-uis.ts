import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListHumanTaskUisResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHumanTaskUisRouter = t.router({
  postXAmzTargetSageMakerListHumanTaskUis: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only human task user interfaces that were created before the specified timestamp.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
          ),
        ),
      }),
    )
    .output(ListHumanTaskUisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
