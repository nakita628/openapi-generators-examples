import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        AvailabilityZones: type(AvailabilityZoneSchema).array(),
        Action: "'DisableAvailabilityZonesForLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAvailabilityZonesForLoadBalancer: t.procedure
    .input(type({ Action: "'DisableAvailabilityZonesForLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
