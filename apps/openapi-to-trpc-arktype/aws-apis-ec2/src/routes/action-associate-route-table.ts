import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateRouteTableRouter = t.router({
  getActionAssociateRouteTable: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        RouteTableId: 'string',
        'SubnetId?': 'string',
        'GatewayId?': 'string',
        Action: "'AssociateRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateRouteTable: t.procedure
    .input(type({ Action: "'AssociateRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
