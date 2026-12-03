import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBClusterSnapshotsRouter = t.router({
  getActionDescribeDBClusterSnapshots: t.procedure
    .input(
      type({
        'DBClusterIdentifier?': 'string',
        'DBClusterSnapshotIdentifier?': 'string',
        'SnapshotType?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'IncludeShared?': 'boolean',
        'IncludePublic?': 'boolean',
        'DbClusterResourceId?': 'string',
        Action: "'DescribeDBClusterSnapshots'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterSnapshots: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBClusterSnapshots'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
