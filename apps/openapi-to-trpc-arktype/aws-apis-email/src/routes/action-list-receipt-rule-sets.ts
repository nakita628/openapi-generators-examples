import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListReceiptRuleSetsRouter = t.router({
  getActionListReceiptRuleSets: t.procedure
    .input(
      type({ 'NextToken?': 'string', Action: "'ListReceiptRuleSets'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListReceiptRuleSets: t.procedure
    .input(type({ Action: "'ListReceiptRuleSets'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
