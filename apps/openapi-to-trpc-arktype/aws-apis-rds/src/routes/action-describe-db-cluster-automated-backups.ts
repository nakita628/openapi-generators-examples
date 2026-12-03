import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBClusterAutomatedBackupsRouter = t.router({
  getActionDescribeDBClusterAutomatedBackups: t.procedure
    .input(
      type({
        'DbClusterResourceId?': 'string',
        'DBClusterIdentifier?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeDBClusterAutomatedBackups'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterAutomatedBackups: t.procedure
    .input(type({ Action: "'DescribeDBClusterAutomatedBackups'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
