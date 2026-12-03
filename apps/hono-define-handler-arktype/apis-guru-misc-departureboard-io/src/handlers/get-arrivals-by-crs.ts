import { Hono } from 'hono'
import { getGetArrivalsByCRSCRSHandler } from '../routes'

export const getArrivalsByCrsHandler = new Hono().get(
  '/getArrivalsByCRS/:CRS',
  getGetArrivalsByCRSCRSHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
