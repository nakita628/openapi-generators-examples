import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBClusterBacktracksRouter = t.router({
  getActionDescribeDBClusterBacktracks: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        'BacktrackIdentifier?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeDBClusterBacktracks'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterBacktracks: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBClusterBacktracks'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
