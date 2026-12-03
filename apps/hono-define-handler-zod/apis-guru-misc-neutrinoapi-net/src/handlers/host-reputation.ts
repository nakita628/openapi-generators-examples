import { Hono } from 'hono'
import { getHostReputationHandler } from '../routes'

export const hostReputationHandler = new Hono().get(
  '/host-reputation',
  getHostReputationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
