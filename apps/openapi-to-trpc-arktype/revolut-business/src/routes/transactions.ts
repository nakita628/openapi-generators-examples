import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransactionTypeSchema, TransactionsSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      type({
        'from?': 'string',
        'to?': 'string',
        'account?': 'string.uuid',
        'count?': 'number.integer <= 1000',
        'type?': TransactionTypeSchema,
        'request_id?': 'string',
        'state?': type(
          "'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'",
        ).array(),
      }),
    )
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
