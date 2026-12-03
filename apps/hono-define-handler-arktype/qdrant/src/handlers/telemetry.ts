import { Hono } from 'hono'
import { getTelemetryHandler } from '../routes'

export const telemetryHandler = new Hono().get(
  '/telemetry',
  getTelemetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
