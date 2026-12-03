import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PointGeoJsonSchema } from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  getPointsLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: 'number >= -90 & number <= 90 & number % 0.0001',
        longitude: 'number >= -180 & number <= 180 & number % 0.0001',
      }),
    )
    .output(PointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeRadio: t.procedure
    .input(
      type({
        latitude: 'number >= -90 & number <= 90 & number % 0.0001',
        longitude: 'number >= -180 & number <= 180 & number % 0.0001',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeStations: t.procedure
    .input(
      type({
        latitude: 'number >= -90 & number <= 90 & number % 0.0001',
        longitude: 'number >= -180 & number <= 180 & number % 0.0001',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
