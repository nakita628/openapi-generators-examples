import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainIdSchema,
  ListUserProfilesResponseSchema,
  SortOrderSchema,
  UserProfileNameSchema,
  UserProfileSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListUserProfilesRouter = t.router({
  postXAmzTargetSageMakerListUserProfiles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order for the results. The default is Ascending.'),
        ),
        'SortBy?': type(UserProfileSortKeySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is CreationTime.',
          ),
        ),
        'DomainIdEquals?': type(DomainIdSchema).and(
          type('unknown').describe('A parameter by which to filter the results.'),
        ),
        'UserProfileNameContains?': type(UserProfileNameSchema).and(
          type('unknown').describe('A parameter by which to filter the results.'),
        ),
      }),
    )
    .output(ListUserProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
