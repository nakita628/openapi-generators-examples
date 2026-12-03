import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetActiveReceiptRuleSetRouter = t.router({
  getActionSetActiveReceiptRuleSet: t.procedure
    .input(
      type({
        'RuleSetName?': 'string',
        Action: "'SetActiveReceiptRuleSet'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetActiveReceiptRuleSet: t.procedure
    .input(type({ Action: "'SetActiveReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
