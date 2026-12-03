import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteProvisioningArtifactInputSchema,
  DeleteProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact: t.procedure
    .input(DeleteProvisioningArtifactInputSchema)
    .output(DeleteProvisioningArtifactOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
