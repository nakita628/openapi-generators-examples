import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouteRouter = t.router({
  getActionDeleteVpnConnectionRoute: t.procedure
    .input(
      type({
        DestinationCidrBlock: 'string',
        VpnConnectionId: 'string',
        Action: "'DeleteVpnConnectionRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnectionRoute: t.procedure
    .input(type({ Action: "'DeleteVpnConnectionRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
