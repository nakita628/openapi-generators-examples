import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateReceiptRuleSetRouter = t.router({
  getActionCreateReceiptRuleSet: t.procedure
    .input(
      type({ RuleSetName: 'string', Action: "'CreateReceiptRuleSet'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReceiptRuleSet: t.procedure
    .input(type({ Action: "'CreateReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
