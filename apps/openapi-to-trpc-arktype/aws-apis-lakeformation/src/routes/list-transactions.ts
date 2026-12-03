import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTransactionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTransactionsRouter = t.router({
  postListTransactions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
          ),
        'StatusFilter?': type("'ALL' | 'COMPLETED' | 'ACTIVE' | 'COMMITTED' | 'ABORTED'").describe(
          ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        ),
      }),
    )
    .output(ListTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
