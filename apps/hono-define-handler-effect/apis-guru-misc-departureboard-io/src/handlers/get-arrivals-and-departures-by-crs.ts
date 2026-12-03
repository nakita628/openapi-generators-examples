import { Hono } from 'hono'
import { getGetArrivalsAndDeparturesByCRSCRSHandler } from '../routes'

export const getArrivalsAndDeparturesByCrsHandler = new Hono().get(
  '/getArrivalsAndDeparturesByCRS/:CRS',
  getGetArrivalsAndDeparturesByCRSCRSHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
