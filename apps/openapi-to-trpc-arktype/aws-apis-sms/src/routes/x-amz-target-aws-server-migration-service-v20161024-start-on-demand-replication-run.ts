import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartOnDemandReplicationRunRequestSchema,
  StartOnDemandReplicationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun: t.procedure
      .input(StartOnDemandReplicationRunRequestSchema)
      .output(StartOnDemandReplicationRunResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
