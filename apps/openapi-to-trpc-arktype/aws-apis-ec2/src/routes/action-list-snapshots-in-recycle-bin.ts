import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnapshotIdSchema } from '../components'

const t = initTRPC.create()

export const ActionListSnapshotsInRecycleBinRouter = t.router({
  getActionListSnapshotsInRecycleBin: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'SnapshotId?': type(type(SnapshotIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'ListSnapshotsInRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSnapshotsInRecycleBin: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListSnapshotsInRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
