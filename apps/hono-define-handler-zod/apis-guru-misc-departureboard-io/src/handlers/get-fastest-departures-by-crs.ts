import { Hono } from 'hono'
import { getGetFastestDeparturesByCRSCRSHandler } from '../routes'

export const getFastestDeparturesByCrsHandler = new Hono().get(
  '/getFastestDeparturesByCRS/:CRS',
  getGetFastestDeparturesByCRSCRSHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
