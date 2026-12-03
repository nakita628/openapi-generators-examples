import { Hono } from 'hono'
import { getCurrenciesHandler, putCurrenciesHandler } from '../routes'

export const currenciesHandler = new Hono()
  .get(
    '/Currencies',
    getCurrenciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Currencies',
    putCurrenciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
