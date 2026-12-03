import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, ListServiceActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListServiceActionsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListServiceActions: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListServiceActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
