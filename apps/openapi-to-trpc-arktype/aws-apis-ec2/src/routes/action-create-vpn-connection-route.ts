import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateVpnConnectionRouteRouter = t.router({
  getActionCreateVpnConnectionRoute: t.procedure
    .input(
      type({
        DestinationCidrBlock: 'string',
        VpnConnectionId: 'string',
        Action: "'CreateVpnConnectionRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnectionRoute: t.procedure
    .input(type({ Action: "'CreateVpnConnectionRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
