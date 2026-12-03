import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionHistoryRouter = t.router({
  getActionDescribeEnvironmentManagedActionHistory: t.procedure
    .input(
      type({
        'EnvironmentId?': 'string',
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'NextToken?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 100',
        Action: "'DescribeEnvironmentManagedActionHistory'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActionHistory: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeEnvironmentManagedActionHistory'",
        Version: "'2010-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
