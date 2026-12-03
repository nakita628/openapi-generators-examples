import { Hono } from 'hono'
import { getFindPlacesPrefixHandler } from '../routes'

export const findPlacesPrefixHandler = new Hono().get(
  '/find_places_prefix',
  getFindPlacesPrefixHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
