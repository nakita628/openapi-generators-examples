import { Hono } from 'hono'
import { getCountriesTypeHandler } from '../routes'

export const countriesHandler = new Hono().get(
  '/countries/:type',
  getCountriesTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
