import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListQuerySuggestionsBlockListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockLists: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
          ),
        ),
      }),
    )
    .output(ListQuerySuggestionsBlockListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
