import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateClientVpnTargetNetworkRouter = t.router({
  getActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        AssociationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateClientVpnTargetNetwork'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateClientVpnTargetNetwork: t.procedure
    .input(type({ Action: "'DisassociateClientVpnTargetNetwork'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
