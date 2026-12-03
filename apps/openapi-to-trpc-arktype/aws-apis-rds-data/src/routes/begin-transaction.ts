import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BeginTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const BeginTransactionRouter = t.router({
  postBeginTransaction: t.procedure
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
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database schema.'),
      }),
    )
    .output(BeginTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
