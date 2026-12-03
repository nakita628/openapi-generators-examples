import { Hono } from 'hono'
import {
  getV1CitiesHandler,
  getV1CountriesHandler,
  getV1CountriesCountryIdHandler,
  getV1LatestHandler,
  getV1LatestLocationIdHandler,
  getV1LocationsHandler,
  getV1LocationsLocationIdHandler,
  getV1MeasurementsHandler,
  getV1ParametersHandler,
  getV1SourcesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/cities',
    getV1CitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/countries',
    getV1CountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/countries/:country_id',
    getV1CountriesCountryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/latest',
    getV1LatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/latest/:location_id',
    getV1LatestLocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/locations',
    getV1LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/locations/:location_id',
    getV1LocationsLocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/measurements',
    getV1MeasurementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/parameters',
    getV1ParametersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sources',
    getV1SourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
