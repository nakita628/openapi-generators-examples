import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoadBalancerAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyLoadBalancerAttributesRouter = t.router({
  getActionModifyLoadBalancerAttributes: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        Attributes: type(type(LoadBalancerAttributeSchema).array()).and(type('unknown[] <= 20')),
        Action: "'ModifyLoadBalancerAttributes'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLoadBalancerAttributes: t.procedure
    .input(type({ Action: "'ModifyLoadBalancerAttributes'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
