import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateCreatedArtifactRequestSchema,
  AssociateCreatedArtifactResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubAssociateCreatedArtifactRouter = t.router({
  postXAmzTargetAWSMigrationHubAssociateCreatedArtifact: t.procedure
    .input(AssociateCreatedArtifactRequestSchema)
    .output(AssociateCreatedArtifactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
