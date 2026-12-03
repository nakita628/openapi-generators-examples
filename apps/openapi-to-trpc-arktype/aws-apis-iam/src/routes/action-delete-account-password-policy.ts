import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteAccountPasswordPolicyRouter = t.router({
  getActionDeleteAccountPasswordPolicy: t.procedure
    .input(type({ Action: "'DeleteAccountPasswordPolicy'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAccountPasswordPolicy: t.procedure
    .input(type({ Action: "'DeleteAccountPasswordPolicy'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
