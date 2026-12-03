import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CancelTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelTransactionRouter = t.router({
  postCancelTransaction: t.procedure
    .input(
      type({
        TransactionId: type('string')
          .and(/[\p{L}\p{N}\p{P}]*/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The transaction to cancel.'),
      }),
    )
    .output(CancelTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
