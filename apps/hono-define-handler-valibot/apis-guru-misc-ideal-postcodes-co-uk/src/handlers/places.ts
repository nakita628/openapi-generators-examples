import { Hono } from 'hono'
import { getPlacesHandler, getPlacesPlaceHandler } from '../routes'

export const placesHandler = new Hono()
  .get(
    '/places',
    getPlacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/places/$:place',
    getPlacesPlaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
