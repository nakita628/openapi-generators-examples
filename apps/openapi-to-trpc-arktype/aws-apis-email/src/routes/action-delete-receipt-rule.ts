import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteReceiptRuleRouter = t.router({
  getActionDeleteReceiptRule: t.procedure
    .input(
      type({
        RuleSetName: 'string',
        RuleName: 'string',
        Action: "'DeleteReceiptRule'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptRule: t.procedure
    .input(type({ Action: "'DeleteReceiptRule'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
