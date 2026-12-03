import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListPortfolioAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess: t.procedure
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
        'OrganizationParentId?': type(IdSchema).and(
          type('unknown').describe(
            'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
          ),
        ),
      }),
    )
    .output(ListPortfolioAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
