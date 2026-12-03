import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        replicationJobId: type(ReplicationJobIdSchema).and(
          type('unknown').describe('The ID of the replication job.'),
        ),
      }),
    )
    .output(GetReplicationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
