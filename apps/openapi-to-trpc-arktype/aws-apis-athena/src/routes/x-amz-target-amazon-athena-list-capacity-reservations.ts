import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCapacityReservationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListCapacityReservationsRouter = t.router({
  postXAmzTargetAmazonAthenaListCapacityReservations: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListCapacityReservationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
