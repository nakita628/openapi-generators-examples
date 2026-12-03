import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyVpnConnectionRouter = t.router({
  getActionModifyVpnConnection: t.procedure
    .input(
      type({
        VpnConnectionId: 'string',
        'TransitGatewayId?': 'string',
        'CustomerGatewayId?': 'string',
        'VpnGatewayId?': 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVpnConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpnConnection: t.procedure
    .input(type({ Action: "'ModifyVpnConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
