import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListLocationsRouter = t.router({
  postXAmzTargetGameLiftListLocations: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'Filters?': type(LocationFilterListSchema).and(
          type('unknown').describe(
            'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
          ),
        ),
      }),
    )
    .output(ListLocationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
