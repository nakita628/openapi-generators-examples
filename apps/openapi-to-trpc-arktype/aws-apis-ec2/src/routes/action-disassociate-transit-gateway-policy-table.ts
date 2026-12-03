import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayPolicyTableRouter = t.router({
  getActionDisassociateTransitGatewayPolicyTable: t.procedure
    .input(
      type({
        TransitGatewayPolicyTableId: 'string',
        TransitGatewayAttachmentId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateTransitGatewayPolicyTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayPolicyTable: t.procedure
    .input(type({ Action: "'DisassociateTransitGatewayPolicyTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
