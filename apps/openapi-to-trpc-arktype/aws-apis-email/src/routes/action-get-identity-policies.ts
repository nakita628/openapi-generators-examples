import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityPoliciesRouter = t.router({
  getActionGetIdentityPolicies: t.procedure
    .input(
      type({
        Identity: 'string',
        PolicyNames: type(PolicyNameSchema).array(),
        Action: "'GetIdentityPolicies'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityPolicies: t.procedure
    .input(type({ Action: "'GetIdentityPolicies'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
