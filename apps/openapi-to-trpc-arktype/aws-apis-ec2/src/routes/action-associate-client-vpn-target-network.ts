import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateClientVpnTargetNetworkRouter = t.router({
  getActionAssociateClientVpnTargetNetwork: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        SubnetId: 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateClientVpnTargetNetwork'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateClientVpnTargetNetwork: t.procedure
    .input(type({ Action: "'AssociateClientVpnTargetNetwork'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
