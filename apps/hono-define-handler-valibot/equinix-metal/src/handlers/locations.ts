import { Hono } from 'hono'
import { getLocationsMetrosHandler, getLocationsMetrosIdHandler } from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations/metros',
    getLocationsMetrosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/metros/:id',
    getLocationsMetrosIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
