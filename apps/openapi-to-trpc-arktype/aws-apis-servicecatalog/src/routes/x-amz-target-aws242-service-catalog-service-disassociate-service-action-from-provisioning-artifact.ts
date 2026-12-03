import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact:
      t.procedure
        .input(DisassociateServiceActionFromProvisioningArtifactInputSchema)
        .output(DisassociateServiceActionFromProvisioningArtifactOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
