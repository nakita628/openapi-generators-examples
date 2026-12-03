import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReplaceVpnTunnelRouter = t.router({
  getActionReplaceVpnTunnel: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        'ApplyPendingMaintenance?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'ReplaceVpnTunnel'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceVpnTunnel: t.procedure
    .input(type({ Action: "'ReplaceVpnTunnel'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
