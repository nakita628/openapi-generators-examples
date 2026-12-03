import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterInstancesWithLoadBalancerRouter = t.router({
  getActionRegisterInstancesWithLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        Instances: type(InstanceSchema).array(),
        Action: "'RegisterInstancesWithLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterInstancesWithLoadBalancer: t.procedure
    .input(type({ Action: "'RegisterInstancesWithLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
