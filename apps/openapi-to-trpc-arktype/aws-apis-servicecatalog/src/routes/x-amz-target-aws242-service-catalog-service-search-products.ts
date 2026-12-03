import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceSearchProductsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceSearchProducts: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        'Filters?': type(ProductViewFiltersSchema).and(
          type('unknown').describe(
            'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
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
      }),
    )
    .output(SearchProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
