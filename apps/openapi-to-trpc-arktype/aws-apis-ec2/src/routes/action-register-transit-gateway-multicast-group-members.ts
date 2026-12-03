import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTransitGatewayMulticastGroupMembersRouter = t.router({
  getActionRegisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      type({
        TransitGatewayMulticastDomainId: 'string',
        'GroupIpAddress?': 'string',
        NetworkInterfaceIds: type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'RegisterTransitGatewayMulticastGroupMembers'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      type({ Action: "'RegisterTransitGatewayMulticastGroupMembers'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
