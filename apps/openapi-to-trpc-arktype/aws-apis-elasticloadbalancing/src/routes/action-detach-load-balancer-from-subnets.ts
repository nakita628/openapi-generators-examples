import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancerFromSubnetsRouter = t.router({
  getActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Subnets: type(SubnetIdSchema).array(),
        Action: "'DetachLoadBalancerFromSubnets'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancerFromSubnets: t.procedure
    .input(type({ Action: "'DetachLoadBalancerFromSubnets'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
