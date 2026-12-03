import { Hono } from 'hono'
import { getCurrenciesHandler } from '../routes'

export const currenciesHandler = new Hono().get(
  '/currencies',
  getCurrenciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
