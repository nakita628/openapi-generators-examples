import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayRouteTableIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayRouteTablesRouter = t.router({
  getActionDescribeTransitGatewayRouteTables: t.procedure
    .input(
      type({
        'TransitGatewayRouteTableIds?': type(
          type(TransitGatewayRouteTableIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeTransitGatewayRouteTables'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayRouteTables: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTransitGatewayRouteTables'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
