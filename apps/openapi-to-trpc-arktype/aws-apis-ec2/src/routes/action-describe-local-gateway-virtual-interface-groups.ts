import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayVirtualInterfaceGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayVirtualInterfaceGroupsRouter = t.router({
  getActionDescribeLocalGatewayVirtualInterfaceGroups: t.procedure
    .input(
      type({
        'LocalGatewayVirtualInterfaceGroupId?': type(
          type(LocalGatewayVirtualInterfaceGroupIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeLocalGatewayVirtualInterfaceGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayVirtualInterfaceGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLocalGatewayVirtualInterfaceGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
