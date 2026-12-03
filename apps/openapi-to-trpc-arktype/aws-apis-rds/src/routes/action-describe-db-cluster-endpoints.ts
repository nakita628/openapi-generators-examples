import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBClusterEndpointsRouter = t.router({
  getActionDescribeDBClusterEndpoints: t.procedure
    .input(
      type({
        'DBClusterIdentifier?': 'string',
        'DBClusterEndpointIdentifier?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeDBClusterEndpoints'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterEndpoints: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBClusterEndpoints'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
