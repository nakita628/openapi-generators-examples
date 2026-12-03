import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoadBalancerArnSchema, LoadBalancerNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancersRouter = t.router({
  getActionDescribeLoadBalancers: t.procedure
    .input(
      type({
        'LoadBalancerArns?': type(LoadBalancerArnSchema).array(),
        'Names?': type(LoadBalancerNameSchema).array(),
        'Marker?': 'string',
        'PageSize?': 'number.integer >= 1 & number.integer <= 400',
        Action: "'DescribeLoadBalancers'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancers: t.procedure
    .input(
      type({ 'Marker?': 'string', Action: "'DescribeLoadBalancers'", Version: "'2015-12-01'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
