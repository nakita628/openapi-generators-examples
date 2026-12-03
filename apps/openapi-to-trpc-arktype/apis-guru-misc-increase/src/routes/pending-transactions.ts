import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PendingTransactionListSchema, PendingTransactionSchema } from '../components'

const t = initTRPC.create()

export const pendingTransactionsRouter = t.router({
  getPendingTransactions: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'account_id?': type('string').describe(
          'Filter pending transactions to those belonging to the specified Account.',
        ),
        'route_id?': type('string').describe(
          'Filter pending transactions to those belonging to the specified Route.',
        ),
        'source_id?': type('string').describe(
          'Filter pending transactions to those caused by the specified source.',
        ),
        'status.in?': type("'pending' | 'complete'")
          .array()
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    )
    .output(PendingTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPendingTransactionsPendingTransactionId: t.procedure
    .input(
      type({
        pending_transaction_id: type('string').describe(
          'The identifier of the Pending Transaction.',
        ),
      }),
    )
    .output(PendingTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
