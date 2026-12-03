import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayMulticastDomainAssociationsRouter = t.router({
  getActionAcceptTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'TransitGatewayAttachmentId?': 'string',
        'SubnetIds?': type(type(StringSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'AcceptTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      type({
        Action: "'AcceptTransitGatewayMulticastDomainAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
