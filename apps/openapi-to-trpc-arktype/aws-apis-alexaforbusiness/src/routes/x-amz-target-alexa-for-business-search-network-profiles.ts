import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterListSchema,
  SearchNetworkProfilesResponseSchema,
  SortListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchNetworkProfilesRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchNetworkProfiles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
          ),
        ),
      }),
    )
    .output(SearchNetworkProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
