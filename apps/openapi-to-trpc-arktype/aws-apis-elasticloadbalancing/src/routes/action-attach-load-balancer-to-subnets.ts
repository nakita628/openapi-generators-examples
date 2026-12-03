import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancerToSubnetsRouter = t.router({
  getActionAttachLoadBalancerToSubnets: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Subnets: type(SubnetIdSchema).array(),
        Action: "'AttachLoadBalancerToSubnets'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancerToSubnets: t.procedure
    .input(type({ Action: "'AttachLoadBalancerToSubnets'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
