import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListBudgetsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        ResourceId: type(IdSchema).and(type('unknown').describe('The resource identifier.')),
      }),
    )
    .output(ListBudgetsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
