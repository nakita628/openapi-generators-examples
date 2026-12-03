import { Hono } from 'hono'
import { getGetDeparturesByCRSCRSHandler } from '../routes'

export const getDeparturesByCrsHandler = new Hono().get(
  '/getDeparturesByCRS/:CRS',
  getGetDeparturesByCRSCRSHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
