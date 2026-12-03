import { Hono } from 'hono'
import { getGetNextDeparturesByCRSCRSHandler } from '../routes'

export const getNextDeparturesByCrsHandler = new Hono().get(
  '/getNextDeparturesByCRS/:CRS',
  getGetNextDeparturesByCRSCRSHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
