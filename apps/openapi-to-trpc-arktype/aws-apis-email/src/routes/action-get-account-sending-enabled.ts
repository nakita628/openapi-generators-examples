import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAccountSendingEnabledRouter = t.router({
  getActionGetAccountSendingEnabled: t.procedure
    .input(type({ Action: "'GetAccountSendingEnabled'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountSendingEnabled: t.procedure
    .input(type({ Action: "'GetAccountSendingEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
