import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListIdentityPoliciesRouter = t.router({
  getActionListIdentityPolicies: t.procedure
    .input(type({ Identity: 'string', Action: "'ListIdentityPolicies'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentityPolicies: t.procedure
    .input(type({ Action: "'ListIdentityPolicies'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
