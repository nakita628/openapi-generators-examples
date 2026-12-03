import { Hono } from 'hono'
import { getCurrenciesDisplayHandler, getCurrenciesListingHandler } from '../routes'

export const currenciesHandler = new Hono()
  .get(
    '/currencies/display',
    getCurrenciesDisplayHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/currencies/listing',
    getCurrenciesListingHandler(async (c) => { throw new Error('Not implemented') }),
  )
