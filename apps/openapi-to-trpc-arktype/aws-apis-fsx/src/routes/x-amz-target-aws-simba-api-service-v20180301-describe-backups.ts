import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BackupIdsSchema, DescribeBackupsResponseSchema, FiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'BackupIds?': type(BackupIdsSchema).and(
          type('unknown').describe(
            "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
          ),
        ),
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe(
            'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
          ),
        ),
      }),
    )
    .output(DescribeBackupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
