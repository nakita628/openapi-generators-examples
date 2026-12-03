import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeSnapshotsResultSchema, DirectoryIdSchema, SnapshotIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSnapshotsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSnapshots: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'DirectoryId?': type(DirectoryIdSchema).and(
          type('unknown').describe(
            'The identifier of the directory for which to retrieve snapshot information.',
          ),
        ),
        'SnapshotIds?': type(SnapshotIdsSchema).and(
          type('unknown').describe(
            'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
          ),
        ),
      }),
    )
    .output(DescribeSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
