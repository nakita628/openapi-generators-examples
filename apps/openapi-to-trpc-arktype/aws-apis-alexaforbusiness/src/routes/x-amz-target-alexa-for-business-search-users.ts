import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchUsersResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchUsers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
          ),
        ),
      }),
    )
    .output(SearchUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
