import { Hono } from 'hono'
import { getCountryHandler } from '../routes'

export const countryHandler = new Hono().get(
  '/Country',
  getCountryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
