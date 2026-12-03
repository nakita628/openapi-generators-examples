import { Hono } from 'hono'
import { getSatelliteSatelliteIdHandler, getSatelliteHandler } from '../routes'

export const satelliteHandler = new Hono()
  .get(
    '/satellite/:satelliteId',
    getSatelliteSatelliteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/satellite',
    getSatelliteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
