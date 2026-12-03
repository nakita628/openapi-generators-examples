import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'replicationJobId?': type(ReplicationJobIdSchema).and(
          type('unknown').describe('The ID of the replication job.'),
        ),
      }),
    )
    .output(GetReplicationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
