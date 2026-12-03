import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCloneReceiptRuleSetRouter = t.router({
  getActionCloneReceiptRuleSet: t.procedure
    .input(
      type({
        RuleSetName: 'string',
        OriginalRuleSetName: 'string',
        Action: "'CloneReceiptRuleSet'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCloneReceiptRuleSet: t.procedure
    .input(type({ Action: "'CloneReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
