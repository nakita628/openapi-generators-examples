import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetReceiptRulePositionRouter = t.router({
  getActionSetReceiptRulePosition: t.procedure
    .input(
      type({
        RuleSetName: 'string',
        RuleName: 'string',
        'After?': 'string',
        Action: "'SetReceiptRulePosition'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetReceiptRulePosition: t.procedure
    .input(type({ Action: "'SetReceiptRulePosition'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
