import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteRouter = t.router({
  getActionDeleteLocalGatewayRoute: t.procedure
    .input(
      type({
        'DestinationCidrBlock?': 'string',
        LocalGatewayRouteTableId: 'string',
        'DryRun?': 'boolean',
        'DestinationPrefixListId?': 'string',
        Action: "'DeleteLocalGatewayRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRoute: t.procedure
    .input(type({ Action: "'DeleteLocalGatewayRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
