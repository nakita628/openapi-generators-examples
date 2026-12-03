import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerPolicyRouter = t.router({
  getActionCreateLoadBalancerPolicy: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        PolicyTypeName: 'string',
        'PolicyAttributes?': type(PolicyAttributeSchema).array(),
        Action: "'CreateLoadBalancerPolicy'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerPolicy: t.procedure
    .input(type({ Action: "'CreateLoadBalancerPolicy'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
