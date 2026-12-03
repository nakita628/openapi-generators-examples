import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  GetProvisionedProductOutputsOutputSchema,
  IdSchema,
  OutputKeysSchema,
  ProvisionedProductNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        'ProvisionedProductId?': type(IdSchema).and(
          type('unknown').describe(
            'The identifier of the provisioned product that you want the outputs from.',
          ),
        ),
        'ProvisionedProductName?': type(ProvisionedProductNameSchema).and(
          type('unknown').describe(
            'The name of the provisioned product that you want the outputs from.',
          ),
        ),
        'OutputKeys?': type(OutputKeysSchema).and(
          type('unknown').describe(
            'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
          ),
        ),
      }),
    )
    .output(GetProvisionedProductOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
