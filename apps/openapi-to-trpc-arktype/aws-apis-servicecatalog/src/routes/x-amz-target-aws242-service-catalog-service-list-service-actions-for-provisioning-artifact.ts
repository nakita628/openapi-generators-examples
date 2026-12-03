import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact: t.procedure
      .input(
        type({
          'PageSize?': 'string',
          'PageToken?': 'string',
          ProductId: type(IdSchema).and(
            type('unknown').describe(
              'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
            ),
          ),
          ProvisioningArtifactId: type(IdSchema).and(
            type('unknown').describe(
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
            ),
          ),
          'AcceptLanguage?': type(AcceptLanguageSchema).and(
            type('unknown').describe(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        }),
      )
      .output(ListServiceActionsForProvisioningArtifactOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
