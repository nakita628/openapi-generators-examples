import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListProvisioningArtifactsForServiceActionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction: t.procedure
      .input(
        type({
          'PageSize?': 'string',
          'PageToken?': 'string',
          ServiceActionId: type(IdSchema).and(
            type('unknown').describe(
              'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
            ),
          ),
          'AcceptLanguage?': type(AcceptLanguageSchema).and(
            type('unknown').describe(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        }),
      )
      .output(ListProvisioningArtifactsForServiceActionOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
