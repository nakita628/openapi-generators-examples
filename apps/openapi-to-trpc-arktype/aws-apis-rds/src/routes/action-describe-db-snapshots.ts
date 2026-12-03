import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotsRouter = t.router({
  getActionDescribeDBSnapshots: t.procedure
    .input(
      type({
        'DBInstanceIdentifier?': 'string',
        'DBSnapshotIdentifier?': 'string',
        'SnapshotType?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'IncludeShared?': 'boolean',
        'IncludePublic?': 'boolean',
        'DbiResourceId?': 'string',
        Action: "'DescribeDBSnapshots'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshots: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBSnapshots'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
