import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayPolicyTableRouter = t.router({
  getActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(
      type({
        TransitGatewayPolicyTableId: 'string',
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateTransitGatewayPolicyTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(type({ Action: "'AssociateTransitGatewayPolicyTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
