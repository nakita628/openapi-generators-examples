import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableRouter = t.router({
  getActionDeleteLocalGatewayRouteTable: t.procedure
    .input(
      type({
        LocalGatewayRouteTableId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteLocalGatewayRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTable: t.procedure
    .input(type({ Action: "'DeleteLocalGatewayRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
