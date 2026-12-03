import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  putPoliciesAccountPolicyIdentifier: t.procedure
    .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .output(type({ 'created_roles?': type({}), 'version?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAccountPolicyIdentifier: t.procedure
    .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesAccountPolicyIdentifier: t.procedure
    .input(type({ account: AccountNameSchema, identifier: ResourceIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
