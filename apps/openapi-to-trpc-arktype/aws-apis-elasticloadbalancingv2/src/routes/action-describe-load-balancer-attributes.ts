import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerAttributesRouter = t.router({
  getActionDescribeLoadBalancerAttributes: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        Action: "'DescribeLoadBalancerAttributes'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerAttributes: t.procedure
    .input(type({ Action: "'DescribeLoadBalancerAttributes'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
