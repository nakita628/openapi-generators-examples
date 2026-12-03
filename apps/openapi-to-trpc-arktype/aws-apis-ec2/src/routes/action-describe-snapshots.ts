import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        'Owner?': type(type(StringSchema).and('unknown')).array(),
        'RestorableBy?': type(StringSchema).array(),
        'SnapshotId?': type(type(SnapshotIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeSnapshots'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeSnapshots'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
