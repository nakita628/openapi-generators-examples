import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListLocationsResponseSchema, LocationFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListLocationsRouter = t.router({
  postXAmzTargetFmrsServiceListLocations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(LocationFiltersSchema).and(
          type('unknown').describe(
            'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
          ),
        ),
      }),
    )
    .output(ListLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
