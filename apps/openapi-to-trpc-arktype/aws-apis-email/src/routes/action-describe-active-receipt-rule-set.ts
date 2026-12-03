import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeActiveReceiptRuleSetRouter = t.router({
  getActionDescribeActiveReceiptRuleSet: t.procedure
    .input(type({ Action: "'DescribeActiveReceiptRuleSet'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeActiveReceiptRuleSet: t.procedure
    .input(type({ Action: "'DescribeActiveReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
