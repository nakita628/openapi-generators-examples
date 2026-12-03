import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayRoutetableIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTablesRouter = t.router({
  getActionDescribeLocalGatewayRouteTables: t.procedure
    .input(
      type({
        'LocalGatewayRouteTableId?': type(
          type(LocalGatewayRoutetableIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeLocalGatewayRouteTables'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayRouteTables: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLocalGatewayRouteTables'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
