import { Hono } from 'hono'
import { getHealthCheckHandler } from '../routes'

export const healthCheckHandler = new Hono().get(
  '/health-check',
  getHealthCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
