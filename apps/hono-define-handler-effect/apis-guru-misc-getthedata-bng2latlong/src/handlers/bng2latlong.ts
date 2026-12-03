import { Hono } from 'hono'
import { getBng2latlongEastingNorthingHandler } from '../routes'

export const bng2latlongHandler = new Hono().get(
  '/bng2latlong/:easting/:northing',
  getBng2latlongEastingNorthingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
