import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPoliciesRouter = t.router({
  getActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      type({
        'LoadBalancerName?': 'string',
        'PolicyNames?': type(PolicyNameSchema).array(),
        Action: "'DescribeLoadBalancerPolicies'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicies: t.procedure
    .input(type({ Action: "'DescribeLoadBalancerPolicies'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
