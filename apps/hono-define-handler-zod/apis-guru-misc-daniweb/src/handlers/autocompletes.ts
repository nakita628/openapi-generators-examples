import { Hono } from 'hono'
import { getAutocompletesHandler } from '../routes'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  getAutocompletesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
