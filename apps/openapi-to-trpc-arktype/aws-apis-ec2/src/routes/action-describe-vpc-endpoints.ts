import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointsRouter = t.router({
  getActionDescribeVpcEndpoints: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'VpcEndpointId?': type(type(VpcEndpointIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
