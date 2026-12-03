import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteReceiptRuleSetRouter = t.router({
  getActionDeleteReceiptRuleSet: t.procedure
    .input(
      type({ RuleSetName: 'string', Action: "'DeleteReceiptRuleSet'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptRuleSet: t.procedure
    .input(type({ Action: "'DeleteReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
