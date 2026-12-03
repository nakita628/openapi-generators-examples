import { Hono } from 'hono'
import { getGetPathwayInfoHandler } from '../routes'

export const getPathwayInfoHandler = new Hono().get(
  '/getPathwayInfo',
  getGetPathwayInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
