import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AirportResponseSchema } from '../components'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesAircraftAircraftCode: t.procedure
    .input(type({ aircraftCode: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirlinesAirlineCode: t.procedure
    .input(type({ airlineCode: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsNearestLatitudeLongitude: t.procedure
    .input(
      type({
        latitude: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        longitude: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'lang?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsAirportCode: t.procedure
    .input(
      type({
        airportCode: 'string',
        'lang?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'LHoperated?': 'boolean',
      }),
    )
    .output(AirportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCitiesCityCode: t.procedure
    .input(type({ cityCode: 'string', 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCountriesCountryCode: t.procedure
    .input(
      type({ countryCode: 'string', 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
