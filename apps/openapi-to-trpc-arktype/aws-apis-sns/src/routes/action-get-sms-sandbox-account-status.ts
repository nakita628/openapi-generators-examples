import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetSMSSandboxAccountStatusRouter = t.router({
  getActionGetSMSSandboxAccountStatus: t.procedure
    .input(type({ Action: "'GetSMSSandboxAccountStatus'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSMSSandboxAccountStatus: t.procedure
    .input(type({ Action: "'GetSMSSandboxAccountStatus'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
