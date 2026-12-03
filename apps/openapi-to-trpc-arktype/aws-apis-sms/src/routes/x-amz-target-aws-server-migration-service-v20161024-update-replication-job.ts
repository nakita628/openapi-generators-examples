import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateReplicationJobRequestSchema,
  UpdateReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob: t.procedure
    .input(UpdateReplicationJobRequestSchema)
    .output(UpdateReplicationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
