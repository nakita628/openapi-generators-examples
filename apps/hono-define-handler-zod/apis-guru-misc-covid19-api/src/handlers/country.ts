import { Hono } from 'hono'
import { getCountryHandler, getCountryAllHandler, getCountryCodeHandler } from '../routes'

export const countryHandler = new Hono()
  .get(
    '/country',
    getCountryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/country/all',
    getCountryAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/country/code',
    getCountryCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
