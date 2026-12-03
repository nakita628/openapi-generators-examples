import { Hono } from 'hono'
import { getV1CountriesHandler, getV1CountriesCountryKeyHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    getV1CountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/countries/:countryKey',
    getV1CountriesCountryKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
