import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAccountSummaryRouter = t.router({
  getActionGetAccountSummary: t.procedure
    .input(type({ Action: "'GetAccountSummary'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountSummary: t.procedure
    .input(type({ Action: "'GetAccountSummary'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
