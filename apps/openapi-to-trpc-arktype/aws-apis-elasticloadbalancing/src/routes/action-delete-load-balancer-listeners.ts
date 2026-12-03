import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessPointPortSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerListenersRouter = t.router({
  getActionDeleteLoadBalancerListeners: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        LoadBalancerPorts: type(AccessPointPortSchema).array(),
        Action: "'DeleteLoadBalancerListeners'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerListeners: t.procedure
    .input(type({ Action: "'DeleteLoadBalancerListeners'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
