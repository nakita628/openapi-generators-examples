import { Hono } from 'hono'
import { getGetRegionsHandler } from '../routes'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  getGetRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
