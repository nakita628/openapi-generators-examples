import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSnapshotsResponseSchema,
  SnapshotFiltersSchema,
  SnapshotIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshots: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SnapshotIds?': type(SnapshotIdsSchema).and(
          type('unknown').describe(
            "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
          ),
        ),
        'Filters?': type(SnapshotFiltersSchema).and(
          type('unknown').describe(
            'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
          ),
        ),
      }),
    )
    .output(DescribeSnapshotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
