import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesForBackendServerRouter = t.router({
  getActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        InstancePort: 'number.integer',
        PolicyNames: type(PolicyNameSchema).array(),
        Action: "'SetLoadBalancerPoliciesForBackendServer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(type({ Action: "'SetLoadBalancerPoliciesForBackendServer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
