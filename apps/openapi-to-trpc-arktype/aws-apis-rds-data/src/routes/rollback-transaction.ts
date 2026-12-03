import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RollbackTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const RollbackTransactionRouter = t.router({
  postRollbackTransaction: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name or ARN of the secret that enables access to the DB cluster.'),
        transactionId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe('The identifier of the transaction to roll back.'),
      }),
    )
    .output(RollbackTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
