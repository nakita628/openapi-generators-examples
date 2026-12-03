import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeInsightRulesRouter = t.router({
  getActionDescribeInsightRules: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 500',
        Action: "'DescribeInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInsightRules: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInsightRules'",
        Version: "'2010-08-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
