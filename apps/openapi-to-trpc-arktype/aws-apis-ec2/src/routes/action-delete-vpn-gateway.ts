import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVpnGatewayRouter = t.router({
  getActionDeleteVpnGateway: t.procedure
    .input(
      type({
        VpnGatewayId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteVpnGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnGateway: t.procedure
    .input(type({ Action: "'DeleteVpnGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
