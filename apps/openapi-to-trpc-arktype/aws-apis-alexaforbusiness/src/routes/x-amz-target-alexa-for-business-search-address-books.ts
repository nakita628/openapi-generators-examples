import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchAddressBooksResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchAddressBooksRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchAddressBooks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
          ),
        ),
      }),
    )
    .output(SearchAddressBooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
