import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAppReplicationConfigurationRequestSchema,
  PutAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration: t.procedure
      .input(PutAppReplicationConfigurationRequestSchema)
      .output(PutAppReplicationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
