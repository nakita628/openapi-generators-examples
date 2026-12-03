import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EgressOnlyInternetGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEgressOnlyInternetGatewaysRouter = t.router({
  getActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'EgressOnlyInternetGatewayId?': type(
          type(EgressOnlyInternetGatewayIdSchema).and('unknown'),
        ).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 255',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeEgressOnlyInternetGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeEgressOnlyInternetGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
