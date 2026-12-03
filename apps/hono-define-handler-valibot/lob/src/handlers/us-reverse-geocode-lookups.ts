import { Hono } from 'hono'
import { postUsReverseGeocodeLookupsHandler } from '../routes'

export const usReverseGeocodeLookupsHandler = new Hono().post(
  '/us_reverse_geocode_lookups',
  postUsReverseGeocodeLookupsHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)
