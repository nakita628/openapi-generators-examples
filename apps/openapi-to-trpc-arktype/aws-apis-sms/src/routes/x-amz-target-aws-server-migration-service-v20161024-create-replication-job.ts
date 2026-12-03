import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateReplicationJobRequestSchema,
  CreateReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob: t.procedure
    .input(CreateReplicationJobRequestSchema)
    .output(CreateReplicationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
