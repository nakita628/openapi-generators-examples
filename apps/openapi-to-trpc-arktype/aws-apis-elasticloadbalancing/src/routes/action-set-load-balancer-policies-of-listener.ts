import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesOfListenerRouter = t.router({
  getActionSetLoadBalancerPoliciesOfListener: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        LoadBalancerPort: 'number.integer',
        PolicyNames: type(PolicyNameSchema).array(),
        Action: "'SetLoadBalancerPoliciesOfListener'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesOfListener: t.procedure
    .input(type({ Action: "'SetLoadBalancerPoliciesOfListener'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
