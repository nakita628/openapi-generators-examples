import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StartTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartTransactionRouter = t.router({
  postStartTransaction: t.procedure
    .input(
      type({
        'TransactionType?': type("'READ_AND_WRITE' | 'READ_ONLY'").describe(
          'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        ),
      }),
    )
    .output(StartTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
