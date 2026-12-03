import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerPolicyRouter = t.router({
  getActionDeleteLoadBalancerPolicy: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        PolicyName: 'string',
        Action: "'DeleteLoadBalancerPolicy'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerPolicy: t.procedure
    .input(type({ Action: "'DeleteLoadBalancerPolicy'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
