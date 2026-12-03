import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayVirtualInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayVirtualInterfacesRouter = t.router({
  getActionDescribeLocalGatewayVirtualInterfaces: t.procedure
    .input(
      type({
        'LocalGatewayVirtualInterfaceId?': type(
          type(LocalGatewayVirtualInterfaceIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeLocalGatewayVirtualInterfaces'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayVirtualInterfaces: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLocalGatewayVirtualInterfaces'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
