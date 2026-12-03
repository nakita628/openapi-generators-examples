import { Hono } from 'hono'
import { getEpsTrendHandler } from '../routes'

export const epsTrendHandler = new Hono().get(
  '/eps_trend',
  getEpsTrendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
