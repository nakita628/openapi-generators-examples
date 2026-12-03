import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AvailabilityZoneSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableAvailabilityZonesForLoadBalancerRouter = t.router({
  getActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        AvailabilityZones: type(AvailabilityZoneSchema).array(),
        Action: "'EnableAvailabilityZonesForLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAvailabilityZonesForLoadBalancer: t.procedure
    .input(type({ Action: "'EnableAvailabilityZonesForLoadBalancer'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
