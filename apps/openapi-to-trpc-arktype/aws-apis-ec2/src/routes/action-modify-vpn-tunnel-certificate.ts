import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVpnTunnelCertificateRouter = t.router({
  getActionModifyVpnTunnelCertificate: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVpnTunnelCertificate'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnTunnelCertificate: t.procedure
    .input(type({ Action: "'ModifyVpnTunnelCertificate'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
