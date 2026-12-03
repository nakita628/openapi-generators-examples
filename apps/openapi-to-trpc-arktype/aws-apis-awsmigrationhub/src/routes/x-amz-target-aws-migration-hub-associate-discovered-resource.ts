import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDiscoveredResourceRequestSchema,
  AssociateDiscoveredResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubAssociateDiscoveredResourceRouter = t.router({
  postXAmzTargetAWSMigrationHubAssociateDiscoveredResource: t.procedure
    .input(AssociateDiscoveredResourceRequestSchema)
    .output(AssociateDiscoveredResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
