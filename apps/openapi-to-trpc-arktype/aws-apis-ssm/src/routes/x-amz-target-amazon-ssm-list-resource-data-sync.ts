import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResourceDataSyncResultSchema, ResourceDataSyncTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMListResourceDataSync: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SyncType?': type(ResourceDataSyncTypeSchema).and(
          type('unknown').describe(
            'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
          ),
        ),
      }),
    )
    .output(ListResourceDataSyncResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
