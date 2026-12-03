import { Hono } from 'hono'
import { getHelpCountriesHandler } from '../routes'

export const helpHandler = new Hono().get(
  '/help/countries',
  getHelpCountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
