import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListenerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerListenersRouter = t.router({
  getActionCreateLoadBalancerListeners: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Listeners: type(ListenerSchema).array(),
        Action: "'CreateLoadBalancerListeners'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerListeners: t.procedure
    .input(type({ Action: "'CreateLoadBalancerListeners'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
