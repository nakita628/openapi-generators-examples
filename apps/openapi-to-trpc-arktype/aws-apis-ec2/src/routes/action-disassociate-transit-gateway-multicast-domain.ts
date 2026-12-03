import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayMulticastDomainRouter = t.router({
  getActionDisassociateTransitGatewayMulticastDomain: t.procedure
    .input(
      type({
        TransitGatewayMulticastDomainId: 'string',
        TransitGatewayAttachmentId: 'string',
        SubnetIds: type(type(SubnetIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DisassociateTransitGatewayMulticastDomain'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayMulticastDomain: t.procedure
    .input(type({ Action: "'DisassociateTransitGatewayMulticastDomain'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
