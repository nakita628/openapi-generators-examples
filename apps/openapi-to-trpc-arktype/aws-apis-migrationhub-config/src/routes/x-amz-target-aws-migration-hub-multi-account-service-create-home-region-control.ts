import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateHomeRegionControlRequestSchema,
  CreateHomeRegionControlResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlRouter = t.router({
  postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControl: t.procedure
    .input(CreateHomeRegionControlRequestSchema)
    .output(CreateHomeRegionControlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
