import { Hono } from 'hono'
import { getHealthzHandler } from '../routes'

export const healthzHandler = new Hono().get(
  '/healthz',
  getHealthzHandler(async (c) => { throw new Error('Not implemented') }),
)
