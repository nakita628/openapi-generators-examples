import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ProductSourceSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsAsAdminOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        'PortfolioId?': type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
        'Filters?': type(ProductViewFiltersSchema).and(
          type('unknown').describe(
            'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
          ),
        ),
        'SortBy?': type(ProductViewSortBySchema).and(
          type('unknown').describe(
            'The sort field. If no value is specified, the results are not sorted.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order. If no value is specified, the results are not sorted.',
          ),
        ),
        'ProductSource?': type(ProductSourceSchema).and(
          type('unknown').describe('Access level of the source of the product.'),
        ),
      }),
    )
    .output(SearchProductsAsAdminOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
