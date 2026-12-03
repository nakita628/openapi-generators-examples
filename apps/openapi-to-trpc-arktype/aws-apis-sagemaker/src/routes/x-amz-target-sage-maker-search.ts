import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ResourcePropertyNameSchema,
  ResourceTypeSchema,
  SearchExpressionSchema,
  SearchResponseSchema,
  SearchSortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSearchRouter = t.router({
  postXAmzTargetSageMakerSearch: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Resource: type(ResourceTypeSchema).and(
          type('unknown').describe('The name of the SageMaker resource to search for.'),
        ),
        'SearchExpression?': type(SearchExpressionSchema).and(
          type('unknown').describe(
            'A Boolean conditional statement. Resources must satisfy this condition to be included in search results. You must provide at least one subexpression, filter, or nested filter. The maximum number of recursive <code>SubExpressions</code>, <code>NestedFilters</code>, and <code>Filters</code> that can be included in a <code>SearchExpression</code> object is 50.',
          ),
        ),
        'SortBy?': type(ResourcePropertyNameSchema).and(
          type('unknown').describe(
            'The name of the resource property used to sort the <code>SearchResults</code>. The default is <code>LastModifiedTime</code>.',
          ),
        ),
        'SortOrder?': type(SearchSortOrderSchema).and(
          type('unknown').describe(
            'How <code>SearchResults</code> are ordered. Valid values are <code>Ascending</code> or <code>Descending</code>. The default is <code>Descending</code>.',
          ),
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
