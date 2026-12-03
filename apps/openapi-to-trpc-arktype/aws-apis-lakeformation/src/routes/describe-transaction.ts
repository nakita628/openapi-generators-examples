import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeTransactionRouter = t.router({
  postDescribeTransaction: t.procedure
    .input(
      type({
        TransactionId: type('string')
          .and(/[\p{L}\p{N}\p{P}]*/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The transaction for which to return status.'),
      }),
    )
    .output(DescribeTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
