import { Hono } from 'hono'
import { postTravelTripParserHandler } from '../routes'

export const travelHandler = new Hono().post(
  '/travel/trip-parser',
  postTravelTripParserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
