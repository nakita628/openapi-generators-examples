import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListConstraintsForPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
        'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
      }),
    )
    .output(ListConstraintsForPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
