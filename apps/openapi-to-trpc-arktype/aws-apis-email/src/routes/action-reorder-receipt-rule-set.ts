import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReceiptRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionReorderReceiptRuleSetRouter = t.router({
  getActionReorderReceiptRuleSet: t.procedure
    .input(
      type({
        RuleSetName: 'string',
        RuleNames: type(ReceiptRuleNameSchema).array(),
        Action: "'ReorderReceiptRuleSet'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReorderReceiptRuleSet: t.procedure
    .input(type({ Action: "'ReorderReceiptRuleSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
