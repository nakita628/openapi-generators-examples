import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositories: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'sortBy?': type(SortByEnumSchema).and(
          type('unknown').describe(
            'The criteria used to sort the results of a list repositories operation.',
          ),
        ),
        'order?': type(OrderEnumSchema).and(
          type('unknown').describe(
            'The order in which to sort the results of a list repositories operation.',
          ),
        ),
      }),
    )
    .output(ListRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
