import { Hono } from 'hono'
import {
  getTracesV2HealthHandler,
  getTracesV2VersionHandler,
  getTracesV2TrackingIdHandler,
  deleteTracesV2TrackingIdHandler,
} from '../routes'

export const tracesHandler = new Hono()
  .get(
    '/traces/v2/health',
    getTracesV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traces/v2/version',
    getTracesV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traces/v2/:trackingId',
    getTracesV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/traces/v2/:trackingId',
    deleteTracesV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
