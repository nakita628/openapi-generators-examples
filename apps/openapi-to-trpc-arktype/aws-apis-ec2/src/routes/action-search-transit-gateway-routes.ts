import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionSearchTransitGatewayRoutesRouter = t.router({
  getActionSearchTransitGatewayRoutes: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        Filter: type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'SearchTransitGatewayRoutes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSearchTransitGatewayRoutes: t.procedure
    .input(type({ Action: "'SearchTransitGatewayRoutes'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
