import { Hono } from 'hono'
import { getCountriesHandler } from '../routes'

export const countriesHandler = new Hono().get(
  '/countries',
  getCountriesHandler(async (c) => { throw new Error('Not implemented') }),
)
