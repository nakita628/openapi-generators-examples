import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListStackSetOperationsRouter = t.router({
  getActionListStackSetOperations: t.procedure
    .input(
      type({
        StackSetName: 'string',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'ListStackSetOperations'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListStackSetOperations'",
        Version: "'2010-05-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
