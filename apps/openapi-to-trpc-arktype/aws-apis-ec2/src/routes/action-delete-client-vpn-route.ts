import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteClientVpnRouteRouter = t.router({
  getActionDeleteClientVpnRoute: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        'TargetVpcSubnetId?': 'string',
        DestinationCidrBlock: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteClientVpnRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnRoute: t.procedure
    .input(type({ Action: "'DeleteClientVpnRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
