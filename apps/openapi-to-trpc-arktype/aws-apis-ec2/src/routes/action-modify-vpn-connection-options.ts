import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVpnConnectionOptionsRouter = t.router({
  getActionModifyVpnConnectionOptions: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        'LocalIpv4NetworkCidr?': 'string',
        'RemoteIpv4NetworkCidr?': 'string',
        'LocalIpv6NetworkCidr?': 'string',
        'RemoteIpv6NetworkCidr?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVpnConnectionOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnectionOptions: t.procedure
    .input(type({ Action: "'ModifyVpnConnectionOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
