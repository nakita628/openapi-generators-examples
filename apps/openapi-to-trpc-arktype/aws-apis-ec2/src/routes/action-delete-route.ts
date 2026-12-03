import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteRouteRouter = t.router({
  getActionDeleteRoute: t.procedure
    .input(
      type({
        'DestinationCidrBlock?': 'string',
        'DestinationIpv6CidrBlock?': 'string',
        'DestinationPrefixListId?': 'string',
        'DryRun?': 'boolean',
        RouteTableId: 'string',
        Action: "'DeleteRoute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRoute: t.procedure
    .input(type({ Action: "'DeleteRoute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
