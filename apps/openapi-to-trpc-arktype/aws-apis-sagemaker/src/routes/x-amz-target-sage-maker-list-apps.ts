import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppSortKeySchema,
  DomainIdSchema,
  ListAppsResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAppsRouter = t.router({
  postXAmzTargetSageMakerListApps: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order for the results. The default is Ascending.'),
        ),
        'SortBy?': type(AppSortKeySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is CreationTime.',
          ),
        ),
        'DomainIdEquals?': type(DomainIdSchema).and(
          type('unknown').describe('A parameter to search for the domain ID.'),
        ),
        'UserProfileNameEquals?': type(UserProfileNameSchema).and(
          type('unknown').describe(
            'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
          ),
        ),
        'SpaceNameEquals?': type(SpaceNameSchema).and(
          type('unknown').describe(
            'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
          ),
        ),
      }),
    )
    .output(ListAppsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
