import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchProfilesResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchProfilesRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchProfiles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
          ),
        ),
      }),
    )
    .output(SearchProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
