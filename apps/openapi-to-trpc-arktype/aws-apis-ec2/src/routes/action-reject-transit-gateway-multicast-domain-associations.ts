import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRejectTransitGatewayMulticastDomainAssociationsRouter = t.router({
  getActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'TransitGatewayAttachmentId?': 'string',
        'SubnetIds?': type(type(StringSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'RejectTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        Action: "'RejectTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
