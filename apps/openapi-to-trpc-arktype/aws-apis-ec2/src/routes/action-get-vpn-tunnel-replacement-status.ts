import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetVpnTunnelReplacementStatusRouter = t.router({
  getActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        'DryRun?': 'boolean',
        Action: "'GetVpnTunnelReplacementStatus'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnTunnelReplacementStatus: t.procedure
    .input(type({ Action: "'GetVpnTunnelReplacementStatus'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
