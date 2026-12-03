import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstancesFromLoadBalancerRouter = t.router({
  getActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Instances: type(InstanceSchema).array(),
        Action: "'DeregisterInstancesFromLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstancesFromLoadBalancer: t.procedure
    .input(type({ Action: "'DeregisterInstancesFromLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
