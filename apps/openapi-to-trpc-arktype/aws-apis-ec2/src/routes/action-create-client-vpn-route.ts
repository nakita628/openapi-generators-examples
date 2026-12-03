import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateClientVpnRouteRouter = t.router({
  getActionCreateClientVpnRoute: t.procedure
    .input(
      type({
        ClientVpnEndpointId: 'string',
        DestinationCidrBlock: 'string',
        TargetVpcSubnetId: 'string',
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'CreateClientVpnRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnRoute: t.procedure
    .input(type({ Action: "'CreateClientVpnRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
