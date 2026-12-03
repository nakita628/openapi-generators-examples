import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTransitGatewayMulticastGroupSourcesRouter = t.router({
  getActionDeregisterTransitGatewayMulticastGroupSources: t.procedure
    .input(
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'GroupIpAddress?': 'string',
        'NetworkInterfaceIds?': type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DeregisterTransitGatewayMulticastGroupSources'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTransitGatewayMulticastGroupSources: t.procedure
    .input(
      type({ Action: "'DeregisterTransitGatewayMulticastGroupSources'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
