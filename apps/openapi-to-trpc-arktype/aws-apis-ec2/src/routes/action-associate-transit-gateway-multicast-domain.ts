import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayMulticastDomainRouter = t.router({
  getActionAssociateTransitGatewayMulticastDomain: t.procedure
    .input(
      type({
        TransitGatewayMulticastDomainId: 'string',
        TransitGatewayAttachmentId: 'string',
        SubnetIds: type(type(SubnetIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'AssociateTransitGatewayMulticastDomain'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayMulticastDomain: t.procedure
    .input(type({ Action: "'AssociateTransitGatewayMulticastDomain'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
