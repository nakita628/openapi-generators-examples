import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAccountPasswordPolicyRouter = t.router({
  getActionGetAccountPasswordPolicy: t.procedure
    .input(type({ Action: "'GetAccountPasswordPolicy'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountPasswordPolicy: t.procedure
    .input(type({ Action: "'GetAccountPasswordPolicy'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
