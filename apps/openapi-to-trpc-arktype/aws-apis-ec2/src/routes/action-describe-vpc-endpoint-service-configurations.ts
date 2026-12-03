import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcEndpointServiceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointServiceConfigurationsRouter = t.router({
  getActionDescribeVpcEndpointServiceConfigurations: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ServiceId?': type(type(VpcEndpointServiceIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointServiceConfigurations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpointServiceConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointServiceConfigurations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
