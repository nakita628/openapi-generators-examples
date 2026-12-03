import { Hono } from 'hono'
import {
  getReferencesAircraftAircraftCodeHandler,
  getReferencesAirlinesAirlineCodeHandler,
  getReferencesAirportsNearestLatitudeLongitudeHandler,
  getReferencesAirportsAirportCodeHandler,
  getReferencesCitiesCityCodeHandler,
  getReferencesCountriesCountryCodeHandler,
} from '../routes'

export const referencesHandler = new Hono()
  .get(
    '/references/aircraft/:aircraftCode',
    getReferencesAircraftAircraftCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/airlines/:airlineCode',
    getReferencesAirlinesAirlineCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/airports/nearest/:latitude,:longitude',
    getReferencesAirportsNearestLatitudeLongitudeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/airports/:airportCode',
    getReferencesAirportsAirportCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/cities/:cityCode',
    getReferencesCitiesCityCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/references/countries/:countryCode',
    getReferencesCountriesCountryCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
