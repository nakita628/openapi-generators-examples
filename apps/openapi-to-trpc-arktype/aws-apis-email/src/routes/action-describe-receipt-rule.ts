import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleRouter = t.router({
  getActionDescribeReceiptRule: t.procedure
    .input(
      type({
        RuleSetName: 'string',
        RuleName: 'string',
        Action: "'DescribeReceiptRule'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRule: t.procedure
    .input(type({ Action: "'DescribeReceiptRule'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
