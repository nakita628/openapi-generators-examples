import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchRoadSegmentsSchema, VehicleTrafficCountsforRoadSegmentSchema } from '../components'

const t = initTRPC.create()

export const trafficRouter = t.router({
  getTrafficCountsSegmentId: t.procedure
    .input(type({ segment_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(VehicleTrafficCountsforRoadSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficRoadsNearestLatitudeLongitude: t.procedure
    .input(
      type({
        n: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        latitude: 'number',
        longitude: 'number',
      }),
    )
    .output(SearchRoadSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
