import { Hono } from 'hono'
import { getMapMarkersHandler, getMapReverseGeocodeHandler } from '../routes'

export const mapHandler = new Hono()
  .get(
    '/map/markers',
    getMapMarkersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/map/reverse-geocode',
    getMapReverseGeocodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
