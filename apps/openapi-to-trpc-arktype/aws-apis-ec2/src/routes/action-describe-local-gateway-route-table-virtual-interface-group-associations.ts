import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRouter = t.router(
  {
    getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        type({
          'LocalGatewayRouteTableVirtualInterfaceGroupAssociationId?': type(
            type(LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema).and('unknown'),
          ).array(),
          'Filter?': type(type(FilterSchema).and('unknown')).array(),
          'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
          'NextToken?': 'string',
          'DryRun?': 'boolean',
          Action: "'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'",
          Version: "'2016-11-15'",
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
    postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          Action: "'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'",
          Version: "'2016-11-15'",
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
