import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointConnectionsRouter = t.router({
  getActionDescribeVpcEndpointConnections: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointConnections'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpointConnections: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointConnections'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
