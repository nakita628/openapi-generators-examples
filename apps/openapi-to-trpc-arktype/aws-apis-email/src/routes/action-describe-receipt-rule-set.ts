import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleSetRouter = t.router({
  getActionDescribeReceiptRuleSet: t.procedure
    .input(
      type({ RuleSetName: 'string', Action: "'DescribeReceiptRuleSet'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRuleSet: t.procedure
    .input(type({ Action: "'DescribeReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
