import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayRouteTableVpcAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTableVpcAssociationsRouter = t.router({
  getActionDescribeLocalGatewayRouteTableVpcAssociations: t.procedure
    .input(
      type({
        'LocalGatewayRouteTableVpcAssociationId?': type(
          type(LocalGatewayRouteTableVpcAssociationIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeLocalGatewayRouteTableVpcAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayRouteTableVpcAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLocalGatewayRouteTableVpcAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
