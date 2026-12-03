import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchRoomsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchRoomsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchRooms: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
          ),
        ),
      }),
    )
    .output(SearchRoomsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
