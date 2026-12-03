import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const chargingLocationsRouter = t.router({
  getChargingLocations: t.procedure
    .output(type(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargingLocations: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Charging Location ID'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
        'name?': type('string').describe('User-supplied name for the Charging Location'),
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargingLocationsChargingLocationId: t.procedure
    .input(type({ chargingLocationId: 'string' }))
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChargingLocationsChargingLocationId: t.procedure
    .input(
      type({
        chargingLocationId: 'string',
        body: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChargingLocationsChargingLocationId: t.procedure
    .input(type({ chargingLocationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
