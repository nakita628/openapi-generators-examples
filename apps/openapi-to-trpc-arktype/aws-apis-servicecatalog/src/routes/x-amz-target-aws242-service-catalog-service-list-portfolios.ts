import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, ListPortfoliosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfoliosRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolios: t.procedure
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
    .output(ListPortfoliosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
