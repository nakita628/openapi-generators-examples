import { Hono } from 'hono'
import { getFindPlacesHandler } from '../routes'

export const findPlacesHandler = new Hono().get(
  '/find_places',
  getFindPlacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
