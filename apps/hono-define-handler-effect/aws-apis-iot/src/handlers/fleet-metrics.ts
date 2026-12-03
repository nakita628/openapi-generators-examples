import { Hono } from 'hono'
import { getFleetMetricsHandler } from '../routes'

export const fleetMetricsHandler = new Hono().get(
  '/fleet-metrics',
  getFleetMetricsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
